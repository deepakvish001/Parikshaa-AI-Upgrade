#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: erases each extra entry from the vector. Every erase shifts all the entries
// after it 1 place to the left, so with many extra entries near the front it is O(n^2): about
// 8 * 10^10 moves for 4 * 10^5 entries of the same card.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (auto &x : c) cin >> x;
    size_t i = 2;
    while (i < c.size()) {
        if (c[i] == c[i - 2]) c.erase(c.begin() + i);
        else i++;
    }
    string out = to_string(c.size()) + "\n";
    for (size_t t = 0; t < c.size(); t++) {
        if (t) out += ' ';
        out += to_string(c[t]);
    }
    out += '\n';
    cout << out;
    return 0;
}
