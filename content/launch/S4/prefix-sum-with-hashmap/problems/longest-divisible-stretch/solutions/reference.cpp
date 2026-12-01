#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n + 1, 0);   // a[1..n]; a[0] is not a day
    for (int i = 1; i <= n; i++) cin >> a[i];
    // first[m] = the FIRST prefix index d with pre[d] mod k == m; pre[0] = 0 gives {0: 0}
    unordered_map<long long, int> first;
    first.reserve(2 * n + 2);
    first[0] = 0;
    long long pre = 0;
    int best = 0;
    for (int i = 1; i <= n; i++) {
        pre += a[i];
        long long rem = ((pre % k) + k) % k;   // C++ % can be negative: shift it into 0..k-1
        int j = first.try_emplace(rem, i).first->second;   // an old remainder keeps its first index
        best = max(best, i - j);   // viz: day
    }
    cout << best << "\n";
    return 0;
}
