#include <bits/stdc++.h>
using namespace std;

struct Item {
    string code;
    int qty;
};

// Find the item with this code and add delta to its qty, in place.
// If the new qty would be below 0, ignore this update.
void applyUpdate(vector<Item>& stock, const string& code, int delta) {
    // TODO: your code here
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
    for (const Item& it : stock) out += it.code + " " + to_string(it.qty) + "\n";
    cout << out;
    return 0;
}
