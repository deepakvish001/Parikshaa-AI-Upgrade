#include <bits/stdc++.h>
using namespace std;

struct Op {
    string kind, key, value;
    Op(string kind, string key, string value) : kind(move(kind)), key(move(key)), value(move(value)) {}
};

struct Remote {
    virtual ~Remote() = default;
    virtual vector<string> send(shared_ptr<vector<Op>> ops) = 0;
};

struct Later {
    virtual ~Later() = default;
    virtual bool ready() const = 0;
    virtual string value() = 0;
};

// A store lives until the end of the program, so a Later may keep a plain pointer to it.
struct Store {
    virtual ~Store() = default;
    virtual void put(const string& key, const string& value) = 0;
    virtual shared_ptr<Later> get(const string& key) = 0;
    virtual void flush() = 0;
    virtual int waiting() const = 0;
};

class WaitingReply : public Later {
public:
    bool ready() const override { return false; } // TODO
    string value() override { return ""; }
};

class BatchedStore : public Store {
public:
    BatchedStore(shared_ptr<Remote> remote, int maxBatch) {}
    void put(const string& key, const string& value) override {}
    shared_ptr<Later> get(const string& key) override { return make_shared<WaitingReply>(); }
    void flush() override {}
    int waiting() const override { return 0; }
};

// ---- The program around your classes. ----
struct FarStore : Remote {
    map<string, string> data;
    vector<shared_ptr<vector<Op>>> trips;
    vector<string> send(shared_ptr<vector<Op>> ops) override {
        trips.push_back(ops);
        vector<string> replies;
        for (const Op& op : *ops) {
            if (op.kind == "put") {
                data[op.key] = op.value;
                replies.push_back("ok");
            } else {
                replies.push_back(data.count(op.key) ? data[op.key] : "none");
            }
        }
        return replies;
    }
};

int main() {
    int q;
    cin >> q;
    auto far = make_shared<FarStore>();
    map<string, shared_ptr<Store>> stores;
    vector<shared_ptr<Later>> laters;
    while (q--) {
        string cmd, a, b, c;
        int i;
        cin >> cmd;
        if (cmd == "store") { cin >> a >> i; stores[a] = make_shared<BatchedStore>(far, i); }
        else if (cmd == "put") { cin >> a >> b >> c; stores[a]->put(b, c); }
        else if (cmd == "get") { cin >> a >> b; laters.push_back(stores[a]->get(b)); }
        else if (cmd == "flush") { cin >> a; stores[a]->flush(); }
        else if (cmd == "waiting") { cin >> a; cout << stores[a]->waiting() << "\n"; }
        else if (cmd == "ready") { cin >> i; cout << (laters[i - 1]->ready() ? "yes" : "no") << "\n"; }
        else if (cmd == "value") { cin >> i; cout << laters[i - 1]->value() << "\n"; }
        else {
            if (far->trips.empty()) cout << "-";
            for (size_t t = 0; t < far->trips.size(); t++) {
                if (t) cout << " ";
                const vector<Op>& ops = *far->trips[t];
                for (size_t k = 0; k < ops.size(); k++) {
                    cout << (k ? "," : "") << ops[k].kind << ":" << ops[k].key;
                    if (ops[k].kind == "put") cout << "=" << ops[k].value;
                }
            }
            cout << "\n";
            far->trips.clear();
        }
    }
}
