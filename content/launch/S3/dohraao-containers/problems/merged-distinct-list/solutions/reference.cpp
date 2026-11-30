#include <bits/stdc++.h>
using namespace std;

// set<int> keeps the different prices sorted: insert ignores a price it already has,
// size() is the count, *begin() the smallest, *rbegin() the largest, and walking it from
// begin() to end() gives the final list in increasing order. Every operation is O(log n).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    set<int> prices;
    string out;
    for (int i = 0; i < m; i++) {
        int c;
        cin >> c;
        for (int j = 0; j < c; j++) {
            int p;
            cin >> p;
            prices.insert(p);                                                  // viz: new
        }
        out += to_string(prices.size()) + ' ' + to_string(*prices.begin()) + ' ' +
               to_string(*prices.rbegin()) + '\n';                             // viz: report
    }
    bool firstOne = true;
    for (int p : prices) {
        if (!firstOne) out += ' ';
        out += to_string(p);
        firstOne = false;
    }
    out += '\n';                                                               // viz: final
    cout << out;
    return 0;
}
