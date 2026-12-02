#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Dish i (i = 0 .. n - 1) is bit i of an order code.
    vector<string> name(n);
    vector<int> price(n);
    for (int i = 0; i < n; i++) cin >> name[i] >> price[i];
    int q;
    cin >> q;
    string out;
    for (int j = 0; j < q; j++) {
        int m;
        cin >> m;
        string line;
        int total = 0;  // viz: order
        for (int i = 0; i < n; i++) {
            if ((m >> i) & 1) {  // bit i is 1: dish i is in the order
                line += name[i];
                line += ' ';
                total += price[i];  // viz: pick
            }
        }
        if (line.empty()) line = "none ";  // the code 0 has no dish
        // At most 20 * 10^5 = 2 * 10^6, so an int is enough.
        out += line;
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
