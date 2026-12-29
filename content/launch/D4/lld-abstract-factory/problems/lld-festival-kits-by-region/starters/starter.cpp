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

class NorthKits : public KitFactory {
public:
    // TODO: also write the lamps, sweets and cards
    unique_ptr<Lamp> makeLamp() override { return nullptr; }
    unique_ptr<Sweet> makeSweet(int pieces) override { return nullptr; }
    unique_ptr<Card> makeCard(const string& name) override { return nullptr; }
};

class SouthKits : public KitFactory {
public:
    unique_ptr<Lamp> makeLamp() override { return nullptr; }
    unique_ptr<Sweet> makeSweet(int pieces) override { return nullptr; }
    unique_ptr<Card> makeCard(const string& name) override { return nullptr; }
};

class KitShop {
public:
    void addRegion(const string& region, shared_ptr<KitFactory> factory) {}
    int pack(const string& region, const string& name, int pieces) { return 0; }
    bool addSweets(int number, int pieces) { return false; }
    int price(int number) const { return 0; }
    vector<string> open(int number) const { return {}; }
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
