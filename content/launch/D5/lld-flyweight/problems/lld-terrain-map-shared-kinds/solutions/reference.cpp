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
    map<string, shared_ptr<TileKind>> kinds;

public:
    bool define(const string& name, const string& symbol, int cost) {
        auto known = get(name);
        if (known) {
            known->change(symbol, cost);
            return false;
        }
        kinds[name] = make_shared<TileKind>(name, symbol, cost);
        return true;
    }
    bool derive(const string& name, const string& from) {
        auto source = get(from);
        if (!source || get(name)) return false;
        kinds[name] = make_shared<TileKind>(name, source->symbol(), source->cost());
        return true;
    }
    shared_ptr<TileKind> get(const string& name) const {
        auto it = kinds.find(name);
        return it == kinds.end() ? nullptr : it->second;
    }
};

class TerrainMap {
    shared_ptr<Kinds> kinds;
    vector<vector<shared_ptr<TileKind>>> tiles;

public:
    TerrainMap(shared_ptr<Kinds> kinds, int rows, int cols, const string& name)
        : kinds(kinds), tiles(rows, vector<shared_ptr<TileKind>>(cols, kinds->get(name))) {}
    bool set(int row, int col, const string& name) {
        auto kind = kinds->get(name);
        bool inside = 1 <= row && row <= (int)tiles.size() && 1 <= col && col <= (int)tiles[0].size();
        if (!kind || !inside) return false;
        tiles[row - 1][col - 1] = kind;
        return true;
    }
    string row(int number) const {
        string text;
        for (const auto& kind : tiles[number - 1]) text += kind->symbol();
        return text;
    }
    int cost(int row, int col) const { return tiles[row - 1][col - 1]->cost(); }
    int total() const {
        int sum = 0;
        for (const auto& line : tiles)
            for (const auto& kind : line) sum += kind->cost();
        return sum;
    }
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
