#include <bits/stdc++.h>
using namespace std;

struct Item {
    string code;
    int qty;
};

// Wrong: stock is taken by value (no &). The function changes its own copy of the
// vector, the copy is thrown away at return, and main still prints the old quantities.
void applyUpdate(vector<Item> stock, const string& code, int delta) {
    for (int i = 0; i < (int)stock.size(); i++) {
        if (stock[i].code == code) {
            if (stock[i].qty + delta >= 0) stock[i].qty += delta;
            return;
        }
    }
}

int main() {
    int n;
    cin >> n;
    vector<Item> stock(n);
    for (int i = 0; i < n; i++) cin >> stock[i].code >> stock[i].qty;
    int m;
    cin >> m;
    for (int k = 0; k < m; k++) {
        string code;
        int delta;
        cin >> code >> delta;
        applyUpdate(stock, code, delta);
    }
    for (const Item& it : stock) cout << it.code << ' ' << it.qty << '\n';
    return 0;
}
