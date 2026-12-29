#include <bits/stdc++.h>
using namespace std;

class Store {
    map<string, int> values;

public:
    bool has(const string& key) const { return values.count(key) > 0; }
    int get(const string& key) const {
        auto found = values.find(key);
        return found == values.end() ? 0 : found->second;
    }

    void set(const string& key, int value) { values[key] = value; }
    void remove(const string& key) { values.erase(key); }
};

struct Change {
    virtual ~Change() = default;
    virtual bool apply(Store& store) = 0;
    virtual void undo(Store& store) = 0;
};

class Put : public Change {
public:
    Put(string key, int value) {} // TODO
    bool apply(Store& store) override { return false; }
    void undo(Store& store) override {}
};

class Take : public Change {
public:
    Take(string key, int amount) {}
    bool apply(Store& store) override { return false; }
    void undo(Store& store) override {}
};

class Transaction {
public:
    explicit Transaction(Store& store) {}
    bool add(shared_ptr<Change> change) { return false; }
    bool commit() { return false; }
    bool rollback() { return false; }
    string state() const { return ""; }
};

// ---- The program around your classes. ----
vector<string> diary;

struct Note : Change {
    string word;
    bool ok;
    Note(string word, bool ok) : word(move(word)), ok(ok) {}
    bool apply(Store&) override {
        diary.push_back(ok ? word : "no-" + word);
        return ok;
    }

    void undo(Store&) override { diary.push_back("back-" + word); }
};

int main() {
    int q;
    cin >> q;
    Store store;
    map<string, shared_ptr<Transaction>> all;
    for (string t : {"a", "b", "c"}) all[t] = make_shared<Transaction>(store);
    while (q--) {
        string name, t, key, word;
        cin >> name;
        if (name == "diary") {
            if (diary.empty()) cout << "-";
            for (size_t i = 0; i < diary.size(); i++) cout << (i ? " " : "") << diary[i];
            cout << "\n";
            diary.clear();
            continue;
        }
        cin >> t;
        if (name == "get") cout << (store.has(t) ? to_string(store.get(t)) : "none") << "\n";
        else if (name == "begin") all[t] = make_shared<Transaction>(store);
        else if (name == "state") cout << all[t]->state() << "\n";
        else if (name == "commit") cout << (all[t]->commit() ? "yes" : "no") << "\n";
        else if (name == "rollback") cout << (all[t]->rollback() ? "yes" : "no") << "\n";
        else {
            cin >> key >> word;
            shared_ptr<Change> change;
            if (name == "put") change = make_shared<Put>(key, stoi(word));
            else if (name == "take") change = make_shared<Take>(key, stoi(word));
            else change = make_shared<Note>(key, word == "yes");
            cout << (all[t]->add(change) ? "queued" : "closed") << "\n";
        }
    }
}
