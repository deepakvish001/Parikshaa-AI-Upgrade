#include <bits/stdc++.h>
using namespace std;

struct Item {
    string code;
    int qty;
};

// stock is taken by reference (&), so the change reaches the vector in main.
// A change that would make qty negative is ignored.
void applyUpdate(vector<Item>& stock, const string& code, int delta) {
    for (int i = 0; i < (int)stock.size(); i++) {
        if (stock[i].code == code) {
            int newQty = stock[i].qty + delta;
            if (newQty >= 0) {
                stock[i].qty = newQty;  // viz: apply
            } else {
                int kept = stock[i].qty;  // viz: skip
                (void)kept;
            }
            return;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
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
    string out;
    for (const Item& it : stock) {
        string line = it.code + " " + to_string(it.qty);
        out += line + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
