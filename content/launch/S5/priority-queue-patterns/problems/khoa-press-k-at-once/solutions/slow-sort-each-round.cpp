#include <bits/stdc++.h>
using namespace std;

// Slow idea: the greedy is right (with padding), but every round sorts the whole list again
// to find the k lightest lumps. With k = 2 there are n - 1 rounds, each sorting up to n lumps:
// about 10^5 * 10^5 * log = far more than 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    int r = (n - 1) % (k - 1);
    if (r != 0) for (int p = 0; p < k - 1 - r; p++) w.push_back(0);
    long long total = 0;
    while (w.size() > 1) {
        sort(w.begin(), w.end());
        long long press = 0;
        for (int t = 0; t < k; t++) press += w[t];
        w.erase(w.begin(), w.begin() + k);
        w.push_back(press);
        total += press;
    }
    cout << total << '\n';
    return 0;
}
