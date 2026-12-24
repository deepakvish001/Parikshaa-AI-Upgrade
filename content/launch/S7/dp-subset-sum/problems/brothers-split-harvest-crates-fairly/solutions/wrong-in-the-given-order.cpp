#include <bits/stdc++.h>
using namespace std;

// Return the smallest difference between the two shares.
int smallestGap(int n, const vector<int>& w) {
    int lead = 0;
    for (int x : w) lead = lead > 0 ? lead - x : lead + x;
    if (n > 0) return abs(lead);
    int total = accumulate(w.begin(), w.end(), 0);
    int half = total / 2;
    vector<char> can(half + 1, 0);
    can[0] = 1;
    int best = 0;
    for (int x : w) {
        for (int s = half; s >= x; s--) {
            if (can[s - x]) can[s] = 1;
        }
        for (best = half; !can[best]; best--) {}  // viz: crate
    }
    return total - 2 * best;
}

int main() {
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << smallestGap(n, w) << '\n';
    return 0;
}
