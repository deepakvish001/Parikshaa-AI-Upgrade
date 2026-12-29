#include <bits/stdc++.h>
using namespace std;

struct Weighed {
    virtual ~Weighed() = default;
    virtual string name() const = 0;
    virtual long long grams() const = 0;
};

class Parcel : public Weighed {
public:
    Parcel(string name, long long grams) {} // TODO
    string name() const override { return ""; }
    long long grams() const override { return 0; }
};

class Sack : public Weighed {
public:
    Sack(string name, long long kilos) {}
    string name() const override { return ""; }
    long long grams() const override { return 0; }
};

class Crate : public Weighed {
public:
    Crate(string name, long long bottles, long long each) {}
    string name() const override { return ""; }
    long long grams() const override { return 0; }
};

class Shelf {
public:
    void add(shared_ptr<Weighed> item) {}
    vector<string> names() const { return {}; }
    string heaviest() const { return ""; }
};

// ---- The program around your classes. ----
class Bucket : public Weighed {
    string label;

public:
    long long water = 0;
    explicit Bucket(string name) : label(name) {}
    string name() const override { return label; }
    long long grams() const override { return 500 + water; }
};

int main() {
    int q;
    cin >> q;
    Shelf shelf;
    map<string, shared_ptr<Bucket>> buckets;
    while (q--) {
        string word, name;
        long long a, b;
        cin >> word;
        if (word == "new") shelf = Shelf();
        else if (word == "parcel") { cin >> name >> a; shelf.add(make_shared<Parcel>(name, a)); }
        else if (word == "sack") { cin >> name >> a; shelf.add(make_shared<Sack>(name, a)); }
        else if (word == "crate") { cin >> name >> a >> b; shelf.add(make_shared<Crate>(name, a, b)); }
        else if (word == "bucket") { cin >> name; shelf.add(buckets[name] = make_shared<Bucket>(name)); }
        else if (word == "pour") { cin >> name >> a; buckets[name]->water += a; }
        else if (word == "names") {
            string line;
            for (const auto& n : shelf.names()) line += (line.empty() ? "" : " ") + n;
            cout << (line.empty() ? "-" : line) << "\n";
        } else {
            name = shelf.heaviest();
            cout << (name.empty() ? "-" : name) << "\n";
        }
    }
}
