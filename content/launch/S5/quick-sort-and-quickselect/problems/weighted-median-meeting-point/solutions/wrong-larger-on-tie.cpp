#include <bits/stdc++.h>
using namespace std;

// Wrong: sorts the houses and stops at the first position where the running weight is MORE
// than half (2 * cum > W). When the left part has exactly half the weight, every position from
// that house to the next one is optimal, and this code returns the larger one; the statement
// asks for the smallest. The total is the same, so only the position is wrong.
int main() {
    int n;
    cin >> n;
    vector<pair<long long, long long>> h(n);
    long long W = 0;
    for (auto& [x, w] : h) {
        cin >> x >> w;
        W += w;
    }
    sort(h.begin(), h.end());
    long long cum = 0, p = h.back().first;
    for (auto& [x, w] : h) {
        cum += w;
        if (2 * cum > W) {
            p = x;
            break;
        }
    }
    long long total = 0;
    for (auto& [x, w] : h) total += w * (x > p ? x - p : p - x);
    cout << p << ' ' << total << '\n';
    return 0;
}
