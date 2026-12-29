#include <bits/stdc++.h>
using namespace std;

struct Line {
    string name;
    long long price;
    int quantity;
};

class Cart {
public:
    Cart() {} // TODO
    bool add(const string& name, long long price, int quantity) { return false; }
    bool change(const string& name, int quantity) { return false; }
    bool remove(const string& name) { return false; }
    long long total() const { return 0; }
    vector<Line> lines() const { return {}; }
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
