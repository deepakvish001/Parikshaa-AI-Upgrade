#include <bits/stdc++.h>
using namespace std;

// Return the smallest (heaviest - lightest) over all loadings of three carts.
int smallestSpread(int n, const vector<int>& w) {
    int total = accumulate(w.begin(), w.end(), 0);
    vector<bitset<1201>> rows(total + 1);
    rows[0][0] = 1;
    for (int x : w) {
        for (int a = total; a >= 0; a--) {
            rows[a] |= rows[a] << x;
            if (a >= x) rows[a] |= rows[a - x];  // viz: sack
        }
    }
    int best = total;
    for (int a = 0; a <= total; a++) {
        for (int b = 0; a + b <= total; b++) {
            if (!rows[a][b]) continue;
            int c = total - a - b;
            best = min(best, max({a, b, c}) - min({a, b, c}));
        }
    }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << smallestSpread(n, w) << '\n';
    return 0;
}
