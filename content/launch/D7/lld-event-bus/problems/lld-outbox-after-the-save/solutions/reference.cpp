#include <bits/stdc++.h>
using namespace std;

struct Sender {
    virtual ~Sender() = default;
    virtual bool send(int id, const string& text) = 0;
};

struct Listener {
    virtual ~Listener() = default;
    virtual void on(const string& text) = 0;
};

class Store {
    struct Change {
        map<string, int> values;
        vector<string> texts;
    };
    Sender& sender;
    map<string, int> values;
    deque<pair<int, string>> outbox;
    int lastId = 0;
    unique_ptr<Change> change;

public:
    explicit Store(Sender& sender) : sender(sender) {}
    bool begin() {
        if (change) return false;
        change = make_unique<Change>();
        return true;
    }
    bool set(const string& key, int value) {
        if (!change) return false;
        change->values[key] = value;
        return true;
    }
    bool note(const string& text) {
        if (!change) return false;
        change->texts.push_back(text);
        return true;
    }
    bool save() {
        if (!change) return false;
        for (const auto& [key, value] : change->values) values[key] = value;
        for (const auto& text : change->texts) outbox.emplace_back(++lastId, text);
        change.reset();
        return true;
    }
    bool cancel() {
        if (!change) return false;
        change.reset();
        return true;
    }
    int get(const string& key) const {
        auto at = values.find(key);
        return at == values.end() ? 0 : at->second;
    }
    int deliver() {
        int left = 0;
        while (!outbox.empty() && sender.send(outbox.front().first, outbox.front().second)) {
            outbox.pop_front();
            left++;
        }
        return left;
    }
    vector<int> waiting() const {
        vector<int> ids;
        for (const auto& event : outbox) ids.push_back(event.first);
        return ids;
    }
};

class Inbox {
    Listener& listener;
    unordered_set<int> seen;

public:
    explicit Inbox(Listener& listener) : listener(listener) {}
    bool receive(int id, const string& text) {
        if (!seen.insert(id).second) return false;
        listener.on(text);
        return true;
    }
};

// ---- The program around your classes. ----
struct Printer : Listener {
    void on(const string& text) override { cout << "got " << text << "\n"; }
};

struct Line : Sender {
    Inbox& inbox;
    string kind = "up";
    int left = 0;
    explicit Line(Inbox& inbox) : inbox(inbox) {}
    bool send(int id, const string& text) override {
        cout << "try " << id << " " << text << "\n";
        bool good = kind == "up" || left > 0;
        left--;
        if (good || kind == "lost") inbox.receive(id, text);
        return good;
    }
};

int main() {
    int q, s = 0;
    cin >> q;
    Printer printer;
    Inbox inboxes[] = {Inbox(printer), Inbox(printer)};
    Line lines[] = {Line(inboxes[0]), Line(inboxes[1])};
    Store stores[] = {Store(lines[0]), Store(lines[1])};
    auto told = [](bool done) { cout << (done ? "ok" : "no") << "\n"; };
    while (q--) {
        string cmd, a;
        int n;
        cin >> cmd;
        Store& store = stores[s];
        if (cmd == "use") { cin >> s; s--; }
        else if (cmd == "line") cin >> lines[s].kind >> lines[s].left;
        else if (cmd == "begin") told(store.begin());
        else if (cmd == "save") told(store.save());
        else if (cmd == "cancel") told(store.cancel());
        else if (cmd == "set") { cin >> a >> n; told(store.set(a, n)); }
        else if (cmd == "note") { cin >> a; told(store.note(a)); }
        else if (cmd == "get") { cin >> a; cout << store.get(a) << "\n"; }
        else if (cmd == "deliver") { n = store.deliver(); cout << n << "\n"; }
        else if (cmd == "direct") {
            cin >> n >> a;
            bool fresh = inboxes[s].receive(n, a);
            cout << (fresh ? "new" : "seen") << "\n";
        } else {
            auto ids = store.waiting();
            if (ids.empty()) cout << "-";
            for (size_t i = 0; i < ids.size(); i++) cout << (i ? " " : "") << ids[i];
            cout << "\n";
        }
    }
}
