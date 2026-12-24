#include <bits/stdc++.h>
using namespace std;

// Return the smallest difference when the pot counts differ by at most 1.
int vanGap(int n, const vector<int>& w) {
    int half = n / 2;
    int total = accumulate(w.begin(), w.end(), 0);
    vector<bitset<20001>> can(half + 1);
    can[0][0] = 1;
    for (int i = 0; i < n; i++) {
        for (int k = 1; k <= min(i + 1, half); k++) {
            can[k] |= can[k - 1] << w[i];  // viz: put
        }
    }
    int best = total;
    for (int s = 0; s <= total; s++) {
        if (can[half][s]) best = min(best, abs(total - 2 * s));
    }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << vanGap(n, w) << '\n';
    return 0;
}
