#include <bits/stdc++.h>
using namespace std;

struct Weighed {
    virtual ~Weighed() = default;
    virtual string name() const = 0;
    virtual long long grams() const = 0;
};

class Parcel : public Weighed {
    string label;
    long long weight;

public:
    Parcel(string name, long long grams) : label(name), weight(grams) {}
    string name() const override { return label; }
    long long grams() const override { return weight; }
};

class Sack : public Weighed {
    string label;
    long long kilos;

public:
    Sack(string name, long long kilos) : label(name), kilos(kilos) {}
    string name() const override { return label; }
    long long grams() const override { return kilos * 1000; }
};

class Crate : public Weighed {
    string label;
    long long bottles, each;

public:
    Crate(string name, long long bottles, long long each) : label(name), bottles(bottles), each(each) {}
    string name() const override { return label; }
    long long grams() const override { return bottles * each + 500; }
};

class Shelf {
    vector<shared_ptr<Weighed>> items;

public:
    void add(shared_ptr<Weighed> item) { items.push_back(move(item)); }
    vector<string> names() const {
        auto sorted = items;
        stable_sort(sorted.begin(), sorted.end(),
                    [](const auto& a, const auto& b) { return a->grams() < b->grams(); });
        vector<string> result;
        for (const auto& item : sorted) result.push_back(item->name());
        return result;
    }
    string heaviest() const {
        shared_ptr<Weighed> best;
        for (const auto& item : items) if (!best || item->grams() > best->grams()) best = item;
        return best ? best->name() : "";
    }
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
