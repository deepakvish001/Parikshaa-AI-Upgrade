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

class PricedPiece : public Piece {
    string text;
    int cost;

public:
    PricedPiece(string text, int cost) : text(move(text)), cost(cost) {}
    string label() const override { return text; }
    int price() const override { return cost; }
};

class WoodCollection : public Collection {
    int polish;

public:
    explicit WoodCollection(int polish) : polish(polish) {}
    shared_ptr<Piece> makeChair() override { return make_shared<PricedPiece>("wood-chair", 900 + polish); }
    shared_ptr<Piece> makeTable() override { return make_shared<PricedPiece>("wood-table", 2500 + polish); }
    shared_ptr<Piece> makeSofa() override { return make_shared<PricedPiece>("wood-sofa", 7000 + polish); }
};

class SteelCollection : public Collection {
    int percent;

    shared_ptr<Piece> piece(const string& label, int price) const {
        return make_shared<PricedPiece>(label, price * (100 - percent) / 100);
    }

public:
    explicit SteelCollection(int percent) : percent(percent) {}
    shared_ptr<Piece> makeChair() override { return piece("steel-chair", 700); }
    shared_ptr<Piece> makeTable() override { return piece("steel-table", 1800); }
    shared_ptr<Piece> makeSofa() override { return piece("steel-sofa", 5200); }
};

class Seller {
    shared_ptr<Collection> collection;
    vector<string> kinds;
    vector<shared_ptr<Piece>> pieces;
    vector<vector<string>> done;

    static shared_ptr<Piece> make(Collection& from, const string& kind) {
        if (kind == "chair") return from.makeChair();
        if (kind == "table") return from.makeTable();
        if (kind == "sofa") return from.makeSofa();
        return nullptr;
    }

public:
    explicit Seller(shared_ptr<Collection> collection) : collection(move(collection)) {}
    bool want(const string& kind) {
        auto piece = make(*collection, kind);
        if (!piece) return false;
        kinds.push_back(kind);
        pieces.push_back(piece);
        return true;
    }
    bool changeTo(shared_ptr<Collection> next) {
        vector<shared_ptr<Piece>> fresh;
        for (const string& kind : kinds) {
            auto piece = make(*next, kind);
            if (!piece) return false;
            fresh.push_back(piece);
        }
        collection = move(next);
        pieces = move(fresh);
        return true;
    }
    vector<string> order() const {
        vector<string> labels;
        for (const auto& piece : pieces) labels.push_back(piece->label());
        return labels;
    }
    int total() const {
        int sum = 0;
        for (const auto& piece : pieces) sum += piece->price();
        return sum;
    }
    int close() {
        int sum = total();
        if (!pieces.empty()) done.push_back(order());
        kinds.clear();
        pieces.clear();
        return sum;
    }
    vector<string> closed(int k) const { return k <= (int)done.size() ? done[k - 1] : vector<string>{}; }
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
