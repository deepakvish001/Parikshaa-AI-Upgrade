#include <bits/stdc++.h>
using namespace std;

class TileKind {
    string sign;
    int price;

public:
    const string name;
    TileKind(string name, string symbol, int cost) : sign(symbol), price(cost), name(name) {}
    string symbol() const { return sign; }
    int cost() const { return price; }
    void change(const string& symbol, int cost) {
        sign = symbol;
        price = cost;
    }
};

class Kinds {
public:
    bool define(const string& name, const string& symbol, int cost) { return false; } // TODO
    bool derive(const string& name, const string& from) { return false; }
    shared_ptr<TileKind> get(const string& name) const { return nullptr; }
};

class TerrainMap {
public:
    TerrainMap(shared_ptr<Kinds> kinds, int rows, int cols, const string& name) {}
    bool set(int row, int col, const string& name) { return false; }
    string row(int number) const { return ""; }
    int cost(int row, int col) const { return 0; }
    int total() const { return 0; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    auto kinds = make_shared<Kinds>();
    map<string, shared_ptr<TerrainMap>> maps;
    while (q--) {
        string name, a, b;
        int x, y;
        cin >> name >> a;
        if (name == "define") { cin >> b >> x; cout << (kinds->define(a, b, x) ? "new" : "changed") << "\n"; }
        else if (name == "derive") { cin >> b; cout << (kinds->derive(a, b) ? "yes" : "no") << "\n"; }
        else if (name == "tax") {
            cin >> x;
            auto kind = kinds->get(a);
            if (kind) kind->change(kind->symbol(), kind->cost() + x);
            cout << (kind ? to_string(kind->cost()) : "unknown") << "\n";
        }
        else if (name == "map") { cin >> x >> y >> b; maps[a] = make_shared<TerrainMap>(kinds, x, y, b); }
        else if (name == "set") { cin >> x >> y >> b; cout << (maps[a]->set(x, y, b) ? "yes" : "no") << "\n"; }
        else if (name == "row") { cin >> x; cout << maps[a]->row(x) << "\n"; }
        else if (name == "cost") { cin >> x >> y; cout << maps[a]->cost(x, y) << "\n"; }
        else cout << maps[a]->total() << "\n";
    }
}
