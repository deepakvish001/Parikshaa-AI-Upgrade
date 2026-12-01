#include <bits/stdc++.h>
using namespace std;

// Mistake: replaces the best on "<=" instead of "<", so when two codes with the top count have
// spans of the same length, the later start wins instead of the earlier one.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long, int> cnt, first, last;
    cnt.reserve(2 * n); first.reserve(2 * n); last.reserve(2 * n);
    vector<long long> order;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (!first.count(x)) { first[x] = i; order.push_back(x); }
        last[x] = i;
        cnt[x]++;
    }
    int top = 0;
    for (auto &kv : cnt) top = std::max(top, kv.second);
    int bestLen = n + 1, bestStart = 0;
    for (long long x : order) {
        if (cnt[x] == top) {
            int length = last[x] - first[x] + 1;
            if (length <= bestLen) {
                bestLen = length;
                bestStart = first[x] + 1;
            }
        }
    }
    cout << bestLen << " " << bestStart << "\n";
    return 0;
}
