#include <bits/stdc++.h>
using namespace std;

class FactBook;

struct Rule {
    virtual ~Rule() = default;
    virtual int work(FactBook& book) const = 0;
};

class FactBook {
public:
    void give(const string& name, int value) {} // TODO
    void define(const string& name, shared_ptr<Rule> rule) {}
    int get(const string& name) { return 0; }
};

class AllTrue : public Rule {
public:
    AllTrue(const vector<string>& names) {}
    int work(FactBook& book) const override { return 0; }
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
