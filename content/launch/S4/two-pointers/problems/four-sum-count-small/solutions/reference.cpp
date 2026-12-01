#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> w(n);
    for (auto &v : w) cin >> v;
    // pairs[s] = how many pairs i < j < k have w[i] + w[j] = s, for the current third index k
    unordered_map<long long, long long> pairs;
    pairs.reserve((size_t)n * n);
    long long total = 0;   // up to C(1000, 4), about 4 * 10^10: needs 64 bits
    for (int k = 2; k + 1 < n; k++) {
        int j = k - 1;   // the pairs that end at j = k - 1 become usable now
        for (int i = 0; i < j; i++) {
            long long s = w[i] + w[j];
            pairs[s]++;   // viz: add
        }
        for (int l = k + 1; l < n; l++) {
            auto it = pairs.find(t - w[k] - w[l]);
            long long ways = (it == pairs.end()) ? 0 : it->second;
            if (ways) {
                total += ways;   // viz: match
            }
        }
    }
    cout << total << "\n";
    return 0;
}
