#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every heaviest person still waiting, it scans the whole
// list again for the lightest unused partner. That is about n^2 / 2 = 5 * 10^9 checks when
// n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap;
    cin >> n >> cap;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    sort(w.begin(), w.end());
    vector<char> used(n, 0);
    long long boats = 0;
    for (int r = n - 1; r >= 0; r--) {
        if (used[r]) continue;
        used[r] = 1;
        int partner = -1;
        for (int j = 0; j < n; j++) {
            if (!used[j] && w[j] + w[r] <= cap && (partner == -1 || w[j] < w[partner])) partner = j;
        }
        if (partner != -1) used[partner] = 1;
        boats++;
    }
    cout << boats << "\n";
    return 0;
}
