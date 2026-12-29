#include <bits/stdc++.h>
using namespace std;

struct Source {
    virtual ~Source() = default;
    virtual string read(const string& key) = 0;
};

class Trimmed : public Source {
public:
    Trimmed(shared_ptr<Source> inner, int limit) {} // TODO
    string read(const string& key) override { return ""; }
};

class Masked : public Source {
public:
    Masked(shared_ptr<Source> inner, int keep) {}
    string read(const string& key) override { return ""; }
};

class Counted : public Source {
public:
    explicit Counted(shared_ptr<Source> inner) {}
    string read(const string& key) override { return ""; }
    int reads() const { return 0; }
    int letters() const { return 0; }
};

// ---- The program around your classes. ----
struct Shelf : Source {
    map<string, string> texts;
    int fetches = 0;
    string read(const string& key) override {
        fetches++;
        auto it = texts.find(key);
        return it == texts.end() ? "" : it->second;
    }
};

struct Flipped : Source {
    shared_ptr<Source> inner;
    explicit Flipped(shared_ptr<Source> inner) : inner(move(inner)) {}
    string read(const string& key) override {
        string text = inner->read(key);
        return string(text.rbegin(), text.rend());
    }
};

int main() {
    int q, n;
    cin >> q;
    auto shelf = make_shared<Shelf>();
    shared_ptr<Source> stack_ = shelf;
    vector<shared_ptr<Counted>> counters;
    while (q--) {
        string name, key, text;
        cin >> name;
        if (name == "put") { cin >> key >> text; shelf->texts[key] = text; }
        else if (name == "new") { stack_ = shelf; counters.clear(); }
        else if (name == "trim") { cin >> n; stack_ = make_shared<Trimmed>(stack_, n); }
        else if (name == "mask") { cin >> n; stack_ = make_shared<Masked>(stack_, n); }
        else if (name == "flip") stack_ = make_shared<Flipped>(stack_);
        else if (name == "count") { counters.push_back(make_shared<Counted>(stack_)); stack_ = counters.back(); }
        else if (name == "read") {
            cin >> key;
            text = stack_->read(key);
            cout << (text.empty() ? "-" : text) << "\n";
        } else if (name == "counts") {
            for (auto& c : counters) text += (text.empty() ? "" : " ") + to_string(c->reads()) + ":" + to_string(c->letters());
            cout << (text.empty() ? "-" : text) << "\n";
        } else cout << shelf->fetches << "\n";
    }
}
