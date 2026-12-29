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

class Tag : public Filter {
    string tag;

public:
    explicit Tag(string tag) : tag(move(tag)) {}
    bool matches(const Photo& photo) const override { return photo.has(tag); }
    string show() const override { return tag; }
    int strength() const override { return 4; }
};

string inside(const Filter& part, const Filter& whole) {
    return part.strength() < whole.strength() ? "( " + part.show() + " )" : part.show();
}

class And : public Filter {
    shared_ptr<Filter> left, right;

public:
    And(shared_ptr<Filter> left, shared_ptr<Filter> right) : left(move(left)), right(move(right)) {}
    bool matches(const Photo& photo) const override { return left->matches(photo) && right->matches(photo); }
    string show() const override { return inside(*left, *this) + " and " + inside(*right, *this); }
    int strength() const override { return 2; }
};

class Or : public Filter {
    shared_ptr<Filter> left, right;

public:
    Or(shared_ptr<Filter> left, shared_ptr<Filter> right) : left(move(left)), right(move(right)) {}
    bool matches(const Photo& photo) const override { return left->matches(photo) || right->matches(photo); }
    string show() const override { return inside(*left, *this) + " or " + inside(*right, *this); }
    int strength() const override { return 1; }
};

class Not : public Filter {
    shared_ptr<Filter> inner;

public:
    explicit Not(shared_ptr<Filter> inner) : inner(move(inner)) {}
    bool matches(const Photo& photo) const override { return !inner->matches(photo); }
    string show() const override { return "not " + inside(*inner, *this); }
    int strength() const override { return 3; }
};

class FilterReader {
    deque<string> words;

    bool follows(const string& word) {
        if (words.empty() || words.front() != word) return false;
        words.pop_front();
        return true;
    }

    shared_ptr<Filter> any() {
        auto found = all();
        while (follows("or")) found = make_shared<Or>(found, all());
        return found;
    }

    shared_ptr<Filter> all() {
        auto found = one();
        while (follows("and")) found = make_shared<And>(found, one());
        return found;
    }

    shared_ptr<Filter> one() {
        if (follows("not")) return make_shared<Not>(one());
        if (follows("(")) {
            auto found = any();
            follows(")");
            return found;
        }
        auto found = make_shared<Tag>(words.front());
        words.pop_front();
        return found;
    }

public:
    shared_ptr<Filter> read(const string& text) {
        words.clear();
        istringstream in(text);
        for (string word; in >> word;) words.push_back(word);
        return any();
    }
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
