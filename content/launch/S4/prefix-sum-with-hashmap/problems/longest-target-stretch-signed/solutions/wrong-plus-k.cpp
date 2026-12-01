#include <bits/stdc++.h>
using namespace std;

// Mistake: looks up pre + k instead of pre - k. That finds an earlier total that is k LARGER,
// so it measures stretches whose sum is -k, not k. It only works when k = 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> first;
    first[0] = -1;
    long long pre = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pre += x;
        auto it = first.find(pre + k);
        if (it != first.end()) best = max(best, i - it->second);
        first.emplace(pre, i);
    }
    cout << best << "\n";
    return 0;
}
