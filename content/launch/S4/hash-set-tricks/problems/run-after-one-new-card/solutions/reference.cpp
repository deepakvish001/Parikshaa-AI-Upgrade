#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_set<long long> have;   // repeats collapse into 1 entry
    have.reserve(2 * n + 1);
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        have.insert(v);
    }
    unordered_map<long long, int> endLen;   // last number of a chain -> its length
    endLen.reserve(2 * n + 1);
    vector<pair<long long, int>> starts;    // (first number, length) of every chain
    for (long long x : have) {
        if (!have.count(x - 1)) {   // x starts a chain: walk up from here only
            long long y = x;
            while (have.count(y + 1)) y++;
            int length = (int)(y - x + 1);
            endLen[y] = length;   // viz: run
            starts.push_back({x, length});
        }
    }
    int best = 0;
    for (auto [x, length] : starts) {
        int cand = length + 1;   // buy the number just after this chain
        auto it = endLen.find(x - 2);   // a chain that ends exactly 1 missing number before x
        int left = (it == endLen.end()) ? 0 : it->second;
        if (left > 0) cand = left + 1 + length;   // buy x - 1 and join the 2 chains
        best = max(best, cand);   // viz: best
    }
    cout << best << "\n";
    return 0;
}
