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
    Store* store;
    bool filled = false;
    string reply;

public:
    explicit WaitingReply(Store* store) : store(store) {}
    void fill(const string& text) {
        reply = text;
        filled = true;
    }
    bool ready() const override { return filled; }
    string value() override {
        if (!filled) store->flush();
        return reply;
    }
};

class BatchedStore : public Store {
    shared_ptr<Remote> remote;
    size_t maxBatch;
    shared_ptr<vector<Op>> ops = make_shared<vector<Op>>();
    vector<shared_ptr<WaitingReply>> replies;  // for each op, or null
    map<string, shared_ptr<WaitingReply>> shared;

    void add(const Op& op, shared_ptr<WaitingReply> reply) {
        ops->push_back(op);
        replies.push_back(move(reply));
        if (ops->size() == maxBatch) flush();
    }

public:
    BatchedStore(shared_ptr<Remote> remote, int maxBatch) : remote(move(remote)), maxBatch(maxBatch) {}
    void put(const string& key, const string& value) override {
        shared.erase(key);
        add(Op("put", key, value), nullptr);
    }
    shared_ptr<Later> get(const string& key) override {
        auto it = shared.find(key);
        if (it != shared.end()) return it->second;
        auto reply = make_shared<WaitingReply>(this);
        shared[key] = reply;
        add(Op("get", key, ""), reply);
        return reply;
    }
    void flush() override {
        if (ops->empty()) return;
        auto sent = ops;
        auto waitingReplies = move(replies);
        ops = make_shared<vector<Op>>();
        replies.clear();
        shared.clear();
        vector<string> texts = remote->send(sent);
        for (size_t i = 0; i < texts.size(); i++)
            if (waitingReplies[i]) waitingReplies[i]->fill(texts[i]);
    }
    int waiting() const override { return ops->size(); }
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
