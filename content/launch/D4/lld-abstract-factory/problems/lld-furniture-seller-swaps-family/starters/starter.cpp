#include <bits/stdc++.h>
using namespace std;

struct Piece {
    virtual ~Piece() = default;
    virtual string label() const = 0;
    virtual int price() const = 0;
};

struct Collection {
    virtual ~Collection() = default;
    virtual shared_ptr<Piece> makeChair() = 0;
    virtual shared_ptr<Piece> makeTable() = 0;
    virtual shared_ptr<Piece> makeSofa() = 0;
};

class WoodCollection : public Collection {
public:
    // TODO: also write the class of the pieces
    explicit WoodCollection(int polish) {}
    shared_ptr<Piece> makeChair() override { return nullptr; }
    shared_ptr<Piece> makeTable() override { return nullptr; }
    shared_ptr<Piece> makeSofa() override { return nullptr; }
};

class SteelCollection : public Collection {
public:
    explicit SteelCollection(int percent) {}
    shared_ptr<Piece> makeChair() override { return nullptr; }
    shared_ptr<Piece> makeTable() override { return nullptr; }
    shared_ptr<Piece> makeSofa() override { return nullptr; }
};

class Seller {
public:
    explicit Seller(shared_ptr<Collection> collection) {}
    bool want(const string& kind) { return false; }
    bool changeTo(shared_ptr<Collection> collection) { return false; }
    vector<string> order() const { return {}; }
    int total() const { return 0; }
    int close() { return 0; }
    vector<string> closed(int k) const { return {}; }
};

// ---- The program around your classes. ----
struct OwnPiece : Piece {
    string text;
    int cost;
    OwnPiece(string text, int cost) : text(move(text)), cost(cost) {}
    string label() const override { return text; }
    int price() const override { return cost; }
};

struct OwnCollection : Collection {
    string word, missing;
    int price, made = 0;
    OwnCollection(string word, int price, string missing) : word(move(word)), missing(move(missing)), price(price) {}
    shared_ptr<Piece> make(const string& kind) {
        if (kind == missing) return nullptr;
        return make_shared<OwnPiece>(word + "-" + kind + "-" + to_string(++made), price);
    }

    shared_ptr<Piece> makeChair() override { return make("chair"); }
    shared_ptr<Piece> makeTable() override { return make("table"); }
    shared_ptr<Piece> makeSofa() override { return make("sofa"); }
};

void show(const vector<string>& labels) {
    if (labels.empty()) cout << "-";
    for (size_t i = 0; i < labels.size(); i++) cout << (i ? " " : "") << labels[i];
    cout << "\n";
}

void show(bool yes) { cout << (yes ? "yes\n" : "no\n"); }

int main() {
    int q;
    cin >> q;
    Seller seller(make_shared<WoodCollection>(0));
    while (q--) {
        string name, word, missing;
        int a;
        cin >> name;
        if (name == "wood") { cin >> a; show(seller.changeTo(make_shared<WoodCollection>(a))); }
        else if (name == "steel") { cin >> a; show(seller.changeTo(make_shared<SteelCollection>(a))); }
        else if (name == "own") { cin >> word >> a >> missing; show(seller.changeTo(make_shared<OwnCollection>(word, a, missing))); }
        else if (name == "want") { cin >> word; show(seller.want(word)); }
        else if (name == "order") show(seller.order());
        else if (name == "closed") { cin >> a; show(seller.closed(a)); }
        else cout << (name == "total" ? seller.total() : seller.close()) << "\n";
    }
}
