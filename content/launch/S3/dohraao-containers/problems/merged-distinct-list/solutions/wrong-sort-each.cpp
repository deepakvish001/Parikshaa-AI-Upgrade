#include <bits/stdc++.h>
using namespace std;

// Bug (speed): keeps the different prices in a vector and, after every shop, sorts the whole
// vector and removes repeats with unique. Each shop costs O(D log D) for D prices so far, so
// 10^4 shops over 6 * 10^4 different prices cost far more than 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> prices;
    string out;
    for (int i = 0; i < m; i++) {
        int c;
        cin >> c;
        for (int j = 0; j < c; j++) {
            int p;
            cin >> p;
            prices.push_back(p);
        }
        sort(prices.begin(), prices.end());
        prices.erase(unique(prices.begin(), prices.end()), prices.end());
        out += to_string(prices.size()) + ' ' + to_string(prices.front()) + ' ' +
               to_string(prices.back()) + '\n';
    }
    for (size_t i = 0; i < prices.size(); i++) {
        if (i) out += ' ';
        out += to_string(prices[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
