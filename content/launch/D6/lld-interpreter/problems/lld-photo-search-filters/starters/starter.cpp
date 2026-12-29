#include <bits/stdc++.h>
using namespace std;

struct Photo {
    string name;
    set<string> tags;
    bool has(const string& tag) const { return tags.count(tag) > 0; }
};

struct Filter {
    virtual ~Filter() = default;
    virtual bool matches(const Photo& photo) const = 0;
    virtual string show() const = 0;
    virtual int strength() const = 0;
};

class And : public Filter {
public:
    And(shared_ptr<Filter> left, shared_ptr<Filter> right) {} // TODO
    bool matches(const Photo& photo) const override { return false; }
    string show() const override { return ""; }
    int strength() const override { return 0; }
};

class Or : public Filter {
public:
    Or(shared_ptr<Filter> left, shared_ptr<Filter> right) {}
    bool matches(const Photo& photo) const override { return false; }
    string show() const override { return ""; }
    int strength() const override { return 0; }
};

class Not : public Filter {
public:
    explicit Not(shared_ptr<Filter> inner) {}
    bool matches(const Photo& photo) const override { return false; }
    string show() const override { return ""; }
    int strength() const override { return 0; }
};

class FilterReader {
public:
    shared_ptr<Filter> read(const string& text) { return make_shared<Not>(nullptr); }
};

// ---- The program around your classes. ----
class Xor : public Filter {
    string a, b;

public:
    Xor(string a, string b) : a(move(a)), b(move(b)) {}
    bool matches(const Photo& photo) const override { return photo.has(a) != photo.has(b); }
    string show() const override { return a + " xor " + b; }
    int strength() const override { return 0; }
};

int main() {
    int q;
    cin >> q;
    vector<Photo> album;
    map<string, shared_ptr<Filter>> filters;
    FilterReader reader;
    while (q--) {
        string name, f, a, b, rest;
        cin >> name >> f;
        getline(cin, rest);
        istringstream in(rest);
        if (name == "photo") {
            Photo photo{f, {}};
            while (in >> a) photo.tags.insert(a);
            album.push_back(photo);
            continue;
        }
        if (name == "read") { filters[f] = reader.read(rest); continue; }
        in >> a >> b;
        if (name == "xor") filters[f] = make_shared<Xor>(a, b);
        else if (name == "and") filters[f] = make_shared<And>(filters[a], filters[b]);
        else if (name == "or") filters[f] = make_shared<Or>(filters[a], filters[b]);
        else if (name == "not") filters[f] = make_shared<Not>(filters[a]);
        else if (name == "find") {
            string names;
            for (const auto& p : album)
                if (filters[f]->matches(p)) names += (names.empty() ? "" : " ") + p.name;
            cout << (names.empty() ? "-" : names) << "\n";
        } else cout << filters[f]->show() << "\n";
    }
}
