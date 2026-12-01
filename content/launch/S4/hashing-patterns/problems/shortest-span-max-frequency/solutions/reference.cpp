#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // For every code: its count, its first position and its last position (0-based).
    unordered_map<long long, int> cnt, first, last;
    cnt.reserve(2 * n); first.reserve(2 * n); last.reserve(2 * n);
    vector<long long> order;  // codes in order of their first position
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        if (!first.count(x)) { first[x] = i; order.push_back(x); }
        last[x] = i;
        cnt[x]++;  // viz: count
    }
    int top = 0;
    for (auto &kv : cnt) top = std::max(top, kv.second);
    // The shortest span with the top count for code x runs from first[x] to last[x].
    int bestLen = n + 1, bestStart = 0;
    for (long long x : order) {
        if (cnt[x] == top) {
            int length = last[x] - first[x] + 1;
            if (length < bestLen) {  // strictly shorter: on a tie the earlier start stays
                bestLen = length;
                bestStart = first[x] + 1;  // viz: better
            }
        }
    }
    cout << bestLen << " " << bestStart << "\n";
    return 0;
}
