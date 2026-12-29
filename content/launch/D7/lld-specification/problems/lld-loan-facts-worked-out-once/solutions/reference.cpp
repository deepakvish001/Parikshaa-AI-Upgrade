#include <bits/stdc++.h>
using namespace std;

class FactBook;

struct Rule {
    virtual ~Rule() = default;
    virtual int work(FactBook& book) const = 0;
};

class FactBook {
    map<string, int> given, known;
    map<string, shared_ptr<Rule>> rules;
    map<string, set<string>> uses;   // what a fact used in its last working
    map<string, set<string>> users;  // the defined facts that used a fact
    vector<string> working;

    void dropUsers(const string& name) {
        const set<string> all = users[name];
        for (const auto& user : all)
            if (known.count(user)) drop(user);
    }

    void drop(const string& name) {
        known.erase(name);
        for (const auto& used : uses[name]) users[used].erase(name);
        uses[name].clear();
        dropUsers(name);
    }

public:
    void give(const string& name, int value) {
        int& now = given[name];  // 0 for a new name
        if (now == value) return;
        now = value;
        dropUsers(name);
    }

    void define(const string& name, shared_ptr<Rule> rule) { rules[name] = move(rule); }

    int get(const string& name) {
        if (!working.empty()) {
            uses[working.back()].insert(name);
            users[name].insert(working.back());
        }
        auto rule = rules.find(name);
        if (rule == rules.end()) return given.count(name) ? given[name] : 0;
        if (!known.count(name)) {
            working.push_back(name);
            int value = rule->second->work(*this);
            working.pop_back();
            known[name] = value;
        }
        return known[name];
    }
};

class AllTrue : public Rule {
    vector<string> names;

public:
    AllTrue(const vector<string>& names) : names(names) {}
    int work(FactBook& book) const override {
        for (const auto& name : names) if (book.get(name) == 0) return 0;
        return 1;
    }
};

// ---- The program around your classes. ----
struct Sum : public Rule {
    vector<string> names;
    int work(FactBook& book) const override {
        int sum = 0;
        for (const auto& name : names) sum += book.get(name);
        return min(1000000, sum);
    }
};

struct Least : public Rule {
    string f;
    int n = 0;
    int work(FactBook& book) const override { return book.get(f) >= n ? 1 : 0; }
};

struct Pick : public Rule {
    string f, x, y;
    int work(FactBook& book) const override { return book.get(book.get(f) != 0 ? x : y); }
};

vector<string> notes;

struct Noted : public Rule {
    string name;
    shared_ptr<Rule> rule;
    int work(FactBook& book) const override {
        notes.push_back(name);
        return rule->work(book);
    }
};

int main() {
    int q, k;
    cin >> q;
    map<string, FactBook> books;
    string now = "a";
    while (q--) {
        string word, name;
        cin >> word >> name;
        if (word == "use") now = name;
        else if (word == "give") {
            cin >> k;
            books[now].give(name, k);
        } else if (word == "get") {
            notes.clear();
            cout << books[now].get(name);
            if (notes.empty()) notes.push_back("-");
            for (const auto& note : notes) cout << " " << note;
            cout << "\n";
        } else {
            auto noted = make_shared<Noted>();
            noted->name = name;
            if (word == "alltrue" || word == "sum") {
                auto sum = make_shared<Sum>();
                cin >> k;
                sum->names.resize(k);
                for (auto& f : sum->names) cin >> f;
                if (word == "sum") noted->rule = sum;
                else noted->rule = make_shared<AllTrue>(sum->names);
            } else if (word == "least") {
                auto least = make_shared<Least>();
                cin >> least->f >> least->n;
                noted->rule = least;
            } else {
                auto pick = make_shared<Pick>();
                cin >> pick->f >> pick->x >> pick->y;
                noted->rule = pick;
            }
            books[now].define(name, noted);
        }
    }
}
