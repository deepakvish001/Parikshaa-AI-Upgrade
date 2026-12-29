#include <bits/stdc++.h>
using namespace std;

struct Readable {
    virtual ~Readable() = default;
    virtual vector<string> lines() const = 0;
};

struct Writable : public Readable {
    virtual void add(const string& line) = 0;
    virtual bool replace(int number, const string& line) = 0;
};

class Draft : public Writable {
protected:
    vector<string> all;
public:
    vector<string> lines() const override { return all; }
    void add(const string& line) override { all.push_back(line); }
    bool replace(int number, const string& line) override {
        if (number < 1 || number > (int)all.size()) return false;
        all[number - 1] = line;
        return true;
    }
};

class SealedCopy : public Draft {
public:
    explicit SealedCopy(shared_ptr<Readable> source) { all = source->lines(); }
    void add(const string&) override { throw invalid_argument("this paper is sealed"); }
    bool replace(int, const string&) override { throw invalid_argument("this paper is sealed"); }
};

class LiveView : public Draft {
    shared_ptr<Readable> source;
public:
    explicit LiveView(shared_ptr<Readable> source) : source(source) {}
    vector<string> lines() const override { return source->lines(); }
    void add(const string&) override { throw invalid_argument("this is only a view"); }
    bool replace(int, const string&) override { throw invalid_argument("this is only a view"); }
};

class Shelf {
public:
    void add(const string& name, shared_ptr<Readable> paper) {} // TODO
    vector<string> withWord(const string& word) const { return {}; }
};

// ---- The program around your classes. ----
class Notice : public Readable {
    int k;

public:
    explicit Notice(int k) : k(k) {}
    vector<string> lines() const override {
        vector<string> all;
        for (int i = 1; i <= k; i++) all.push_back("notice " + to_string(i));
        return all;
    }
};

string joined(const string& by, const vector<string>& all) {
    string text;
    for (size_t i = 0; i < all.size(); i++) text += (i ? by : "") + all[i];
    return all.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Readable>> papers;
    Shelf shelf;
    while (q--) {
        string what, name, more;
        int number;
        cin >> what >> name;
        shared_ptr<Readable> made;
        if (what == "draft") made = make_shared<Draft>();
        else if (what == "seal") { cin >> more; made = make_shared<SealedCopy>(papers[more]); }
        else if (what == "view") { cin >> more; made = make_shared<LiveView>(papers[more]); }
        else if (what == "notice") { cin >> number; made = make_shared<Notice>(number); }
        else if (what == "read") cout << joined(" / ", papers[name]->lines()) << "\n";
        else if (what == "scribble") { auto got = papers[name]->lines(); got.insert(got.begin(), "scribble"); }
        else if (what == "find") cout << joined(" ", shelf.withWord(name)) << "\n";
        else {
            if (what == "replace") cin >> number;
            getline(cin >> ws, more);
            auto open = dynamic_pointer_cast<Writable>(papers[name]);
            if (!open) { cout << "read-only\n"; continue; }
            try {
                if (what == "write") { open->add(more); cout << "added\n"; }
                else cout << (open->replace(number, more) ? "done\n" : "no-line\n");
            } catch (const invalid_argument&) { cout << "broken\n"; }
        }
        if (made) { papers[name] = made; shelf.add(name, made); }
    }
}
