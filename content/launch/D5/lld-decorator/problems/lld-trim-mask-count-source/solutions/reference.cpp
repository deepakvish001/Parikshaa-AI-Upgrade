#include <bits/stdc++.h>
using namespace std;

struct Source {
    virtual ~Source() = default;
    virtual string read(const string& key) = 0;
};

class Trimmed : public Source {
    shared_ptr<Source> inner;
    int limit;

public:
    Trimmed(shared_ptr<Source> inner, int limit) : inner(move(inner)), limit(limit) {}
    string read(const string& key) override { return inner->read(key).substr(0, limit); }
};

class Masked : public Source {
    shared_ptr<Source> inner;
    int keep;

public:
    Masked(shared_ptr<Source> inner, int keep) : inner(move(inner)), keep(keep) {}
    string read(const string& key) override {
        string text = inner->read(key);
        int hidden = max(0, (int)text.size() - keep);
        return string(hidden, '*') + text.substr(hidden);
    }
};

class Counted : public Source {
    shared_ptr<Source> inner;
    int readCount = 0, letterCount = 0;

public:
    explicit Counted(shared_ptr<Source> inner) : inner(move(inner)) {}
    string read(const string& key) override {
        string text = inner->read(key);
        readCount++;
        letterCount += (int)text.size();
        return text;
    }
    int reads() const { return readCount; }
    int letters() const { return letterCount; }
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
