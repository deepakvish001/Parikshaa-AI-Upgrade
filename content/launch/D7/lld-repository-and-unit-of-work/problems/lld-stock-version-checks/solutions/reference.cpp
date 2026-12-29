#include <bits/stdc++.h>
using namespace std;

struct Snapshot {
    string name;
    int amount, version;
};

struct Store {
    virtual ~Store() = default;
    virtual bool add(const string& name, int amount) = 0;
    virtual optional<Snapshot> read(const string& name) = 0;
    virtual bool write(const Snapshot& snapshot, int amount) = 0;
};

struct Step {
    virtual ~Step() = default;
    virtual int next(int amount) const = 0;
};

class StockStore : public Store {
    unordered_map<string, Snapshot> items;

public:
    bool add(const string& name, int amount) override {
        return items.emplace(name, Snapshot{name, amount, 1}).second;
    }
    optional<Snapshot> read(const string& name) override {
        auto it = items.find(name);
        return it == items.end() ? nullopt : optional<Snapshot>(it->second);
    }
    bool write(const Snapshot& snapshot, int amount) override {
        auto it = items.find(snapshot.name);
        if (it == items.end() || it->second.version != snapshot.version) return false;
        it->second.amount = amount;
        it->second.version++;
        return true;
    }
};

class StockEditor {
    Store* store;
    int tries;

public:
    StockEditor(Store& store, int tries) : store(&store), tries(tries) {}
    string change(const string& name, const Step& step) {
        for (int i = 0; i < tries; i++) {
            auto seen = store->read(name);
            if (!seen) return "missing";
            int amount = step.next(seen->amount);
            if (amount < 0) return "refused";
            if (store->write(*seen, amount)) return "done";
        }
        return "conflict";
    }
};

// ---- The program around your classes. ----
class BusyStore : public Store {
    Store& inner;

public:
    int reads = 0, writes = 0, busy = 0, left = 0;
    explicit BusyStore(Store& inner) : inner(inner) {}
    bool add(const string& name, int amount) override { return inner.add(name, amount); }
    optional<Snapshot> read(const string& name) override {
        reads++;
        return inner.read(name);
    }
    bool write(const Snapshot& snapshot, int amount) override {
        writes++;
        if (busy > 0) {
            busy--;
            auto now = inner.read(snapshot.name);
            if (now) inner.write(*now, left);
        }
        return inner.write(snapshot, amount);
    }
};

struct Take : Step {
    int count;
    explicit Take(int count) : count(count) {}
    int next(int amount) const override { return amount >= count ? amount - count : -1; }
};

struct Double : Step {
    int next(int amount) const override { return amount * 2 <= 1000000 ? amount * 2 : -1; }
};

int main() {
    int q, n;
    cin >> q;
    StockStore store;
    BusyStore busy(store);
    auto editor = make_unique<StockEditor>(busy, 3);
    map<string, optional<Snapshot>> kept;
    while (q--) {
        string name, item, user;
        cin >> name;
        if (name == "add") {
            cin >> item >> n;
            cout << (store.add(item, n) ? "added" : "exists") << "\n";
        } else if (name == "show" || name == "open") {
            if (name == "open") cin >> user;
            cin >> item;
            auto seen = store.read(item);
            if (name == "open") kept[user] = seen;
            if (seen) cout << seen->amount << " " << seen->version << "\n";
            else cout << "none\n";
        } else if (name == "save") {
            cin >> user >> n;
            auto seen = kept[user];
            cout << (!seen ? "nothing" : store.write(*seen, n) ? "saved" : "conflict") << "\n";
        } else if (name == "busy") {
            cin >> busy.busy >> busy.left;
        } else if (name == "tries") {
            cin >> n;
            editor = make_unique<StockEditor>(busy, n);
        } else if (name == "take") {
            cin >> item >> n;
            cout << editor->change(item, Take(n)) << "\n";
        } else if (name == "double") {
            cin >> item;
            cout << editor->change(item, Double()) << "\n";
        } else {
            cout << busy.reads << " " << busy.writes << "\n";
        }
    }
}
