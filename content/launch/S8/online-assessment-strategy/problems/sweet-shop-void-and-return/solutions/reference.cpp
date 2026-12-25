#include <bits/stdc++.h>
using namespace std;

// key[i] is 'S', 'V' or 'B'; price[i] matters only for 'S'. Return the total after each key.
vector<int> billTotals(const vector<char>& key, const vector<int>& price) {
    vector<int> bill, gone, shown;
    int total = 0;
    for (size_t i = 0; i < key.size(); i++) {
        if (key[i] == 'S') {
            bill.push_back(price[i]);
            gone.clear();
            total += price[i];
        } else if (key[i] == 'V' && !bill.empty()) {
            gone.push_back(bill.back());
            bill.pop_back();
            total -= gone.back();
        } else if (key[i] == 'B' && !gone.empty()) {
            bill.push_back(gone.back());
            gone.pop_back();
            total += bill.back();
        }
        shown.push_back(total);  // viz: key
    }
    return shown;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<char> key(q);
    vector<int> price(q, 0);
    for (int i = 0; i < q; i++) {
        cin >> key[i];
        if (key[i] == 'S') cin >> price[i];
    }
    for (int v : billTotals(key, price)) cout << v << '\n';
    return 0;
}
