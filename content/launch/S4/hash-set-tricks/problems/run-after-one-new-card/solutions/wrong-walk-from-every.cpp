#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: walks up from EVERY number, not only from chain starts, then hops the
// single missing number and walks the next chain too. On a chain of L numbers that is about
// L * L / 2 set lookups: 5 * 10^9 for a chain of 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    unordered_set<long long> have(a.begin(), a.end());
    int best = 0;
    for (long long x : have) {
        long long y = x;
        while (have.count(y + 1)) y++;
        int len = (int)(y - x + 1);
        long long w = y + 1;   // the missing number; walk the chain that starts at y + 2
        while (have.count(w + 1)) w++;
        int right = (int)(w - (y + 1));
        best = max(best, len + 1 + right);
    }
    cout << best << "\n";
    return 0;
}
