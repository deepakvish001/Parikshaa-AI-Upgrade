#include <bits/stdc++.h>
using namespace std;

struct Lamp {
    virtual ~Lamp() = default;
    virtual string name() const = 0;
    virtual int price() const = 0;
};

struct Sweet {
    virtual ~Sweet() = default;
    virtual void add(int pieces) = 0;
    virtual string box() const = 0;
    virtual int price() const = 0;
};

struct Card {
    virtual ~Card() = default;
    virtual string text() const = 0;
};

struct KitFactory {
    virtual ~KitFactory() = default;
    virtual unique_ptr<Lamp> makeLamp() = 0;
    virtual unique_ptr<Sweet> makeSweet(int pieces) = 0;
    virtual unique_ptr<Card> makeCard(const string& name) = 0;
};

class SimpleLamp : public Lamp {
    string called;
    int cost;

public:
    SimpleLamp(string called, int cost) : called(move(called)), cost(cost) {}
    string name() const override { return called; }
    int price() const override { return cost; }
};

class Greeting : public Card {
    string words;

public:
    Greeting(const string& words, const string& name) : words(words + "-" + name) {}
    string text() const override { return words; }
};

class Laddu : public Sweet {
    int pieces;

public:
    explicit Laddu(int pieces) : pieces(pieces) {}
    void add(int more) override { pieces += more; }
    string box() const override { return "laddu-" + to_string(pieces); }
    int price() const override { return 12 * (pieces - pieces / 10); }
};

class MysorePak : public Sweet {
    int pieces;

public:
    explicit MysorePak(int pieces) : pieces(pieces) {}
    void add(int more) override { pieces += more; }
    string box() const override { return "mysore-pak-" + to_string(pieces); }
    int price() const override { return 50 * ((pieces + 3) / 4); }
};

class NorthKits : public KitFactory {
public:
    unique_ptr<Lamp> makeLamp() override { return make_unique<SimpleLamp>("diya", 30); }
    unique_ptr<Sweet> makeSweet(int pieces) override { return make_unique<Laddu>(pieces); }
    unique_ptr<Card> makeCard(const string& name) override { return make_unique<Greeting>("shubh-diwali", name); }
};

class SouthKits : public KitFactory {
public:
    unique_ptr<Lamp> makeLamp() override { return make_unique<SimpleLamp>("vilakku", 80); }
    unique_ptr<Sweet> makeSweet(int pieces) override { return make_unique<MysorePak>(pieces); }
    unique_ptr<Card> makeCard(const string& name) override { return make_unique<Greeting>("iniya-deepavali", name); }
};

struct Kit {
    unique_ptr<Lamp> lamp;
    unique_ptr<Sweet> sweet;
    unique_ptr<Card> card;
    Kit(KitFactory& factory, const string& name, int pieces)
        : lamp(factory.makeLamp()), sweet(factory.makeSweet(pieces)), card(factory.makeCard(name)) {}
};

class KitShop {
    map<string, shared_ptr<KitFactory>> factories;
    vector<Kit> kits;

    bool known(int number) const { return number >= 1 && number <= (int)kits.size(); }

public:
    void addRegion(const string& region, shared_ptr<KitFactory> factory) { factories[region] = move(factory); }
    int pack(const string& region, const string& name, int pieces) {
        auto it = factories.find(region);
        if (it == factories.end()) return 0;
        kits.emplace_back(*it->second, name, pieces);
        return (int)kits.size();
    }
    bool addSweets(int number, int pieces) {
        if (!known(number)) return false;
        kits[number - 1].sweet->add(pieces);
        return true;
    }
    int price(int number) const {
        if (!known(number)) return -1;
        return kits[number - 1].lamp->price() + kits[number - 1].sweet->price();
    }
    vector<string> open(int number) const {
        if (!known(number)) return {};
        const Kit& kit = kits[number - 1];
        return {kit.lamp->name(), kit.sweet->box(), kit.card->text()};
    }
};

// ---- The program around your classes. ----
struct OwnLamp : Lamp {
    string words;
    explicit OwnLamp(string words) : words(move(words)) {}
    string name() const override { return words; }
    int price() const override { return 25; }
};

struct OwnSweet : Sweet {
    string words;
    int rate, pieces;
    OwnSweet(string words, int rate, int pieces) : words(move(words)), rate(rate), pieces(pieces) {}
    void add(int more) override { pieces += more; }
    string box() const override { return words + "-" + to_string(pieces); }
    int price() const override { return rate * pieces; }
};

struct OwnCard : Card {
    string words;
    explicit OwnCard(string words) : words(move(words)) {}
    string text() const override { return words; }
};

struct OwnKits : KitFactory {
    string region;
    int rate;
    OwnKits(string region, int rate) : region(move(region)), rate(rate) {}
    unique_ptr<Lamp> makeLamp() override { return make_unique<OwnLamp>(region + "-lamp"); }
    unique_ptr<Sweet> makeSweet(int pieces) override { return make_unique<OwnSweet>(region + "-sweet", rate, pieces); }
    unique_ptr<Card> makeCard(const string& name) override { return make_unique<OwnCard>(region + "-" + name); }
};

int main() {
    int q;
    cin >> q;
    KitShop shop;
    while (q--) {
        string command, region, name;
        int a, b;
        cin >> command;
        if (command == "north") { cin >> region; shop.addRegion(region, make_shared<NorthKits>()); }
        else if (command == "south") { cin >> region; shop.addRegion(region, make_shared<SouthKits>()); }
        else if (command == "own") { cin >> region >> a; shop.addRegion(region, make_shared<OwnKits>(region, a)); }
        else if (command == "pack") { cin >> region >> name >> a; cout << shop.pack(region, name, a) << "\n"; }
        else if (command == "more") { cin >> a >> b; cout << (shop.addSweets(a, b) ? "yes\n" : "no\n"); }
        else if (command == "price") { cin >> a; cout << shop.price(a) << "\n"; }
        else {
            cin >> a;
            vector<string> texts = shop.open(a);
            if (texts.empty()) cout << "-";
            for (size_t i = 0; i < texts.size(); i++) cout << (i ? " " : "") << texts[i];
            cout << "\n";
        }
    }
}
