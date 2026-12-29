#include <bits/stdc++.h>
using namespace std;

struct Line {
    string name;
    long long price;
    int quantity;
};

class Cart {
    static constexpr int MOST = 20;
    vector<Line> items;

    vector<Line>::iterator lineOf(const string& name) {
        return find_if(items.begin(), items.end(), [&](const Line& line) { return line.name == name; });
    }

public:
    bool add(const string& name, long long price, int quantity) {
        auto line = lineOf(name);
        int pieces = quantity + (line == items.end() ? 0 : line->quantity);
        if (pieces > MOST) return false;
        if (line == items.end()) {
            items.push_back({name, price, pieces});
        } else {
            line->price = price;
            line->quantity = pieces;
        }
        return true;
    }
    bool change(const string& name, int quantity) {
        auto line = lineOf(name);
        if (line == items.end() || quantity > MOST) return false;
        if (quantity == 0) return remove(name);
        line->quantity = quantity;
        return true;
    }
    bool remove(const string& name) {
        auto line = lineOf(name);
        if (line == items.end()) return false;
        items.erase(line);
        return true;
    }
    long long total() const {
        long long sum = 0;
        for (const Line& line : items) sum += line.price * line.quantity;
        return sum;
    }
    vector<Line> lines() const { return items; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    Cart cart;
    vector<Line> mine;
    while (q--) {
        string name, what;
        long long price;
        int quantity;
        size_t i;
        cin >> name;
        if (name == "add") { cin >> what >> price >> quantity; cout << (cart.add(what, price, quantity) ? "yes" : "no") << "\n"; }
        else if (name == "change") { cin >> what >> quantity; cout << (cart.change(what, quantity) ? "yes" : "no") << "\n"; }
        else if (name == "remove") { cin >> what; cout << (cart.remove(what) ? "yes" : "no") << "\n"; }
        else if (name == "total") cout << cart.total() << "\n";
        else if (name == "edit") { cin >> i >> quantity; if (i <= mine.size()) mine[i - 1].quantity = quantity; }
        else if (name == "empty") mine.clear();
        else {
            if (name == "lines") mine = cart.lines();
            if (mine.empty()) cout << "-";
            for (size_t k = 0; k < mine.size(); k++)
                cout << (k ? " " : "") << mine[k].name << ":" << mine[k].price << ":" << mine[k].quantity;
            cout << "\n";
        }
    }
}
