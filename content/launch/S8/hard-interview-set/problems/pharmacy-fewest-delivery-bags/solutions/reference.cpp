#include <bits/stdc++.h>
using namespace std;

int fewestBags(const vector<long long>& weight, long long cap, const vector<pair<int, int>>& pairs) {
    int n = weight.size(), full = 1 << n;
    vector<int> enemy(n, 0), best(full, 0);
    for (auto [a, b] : pairs) {
        enemy[a - 1] |= 1 << (b - 1);
        enemy[b - 1] |= 1 << (a - 1);
    }
    vector<long long> total(full, 0);
    vector<char> fits(full, 1);
    for (int s = 1; s < full; s++) {
        int low = __builtin_ctz(s), rest = s & (s - 1);
        total[s] = total[rest] + weight[low];
        fits[s] = fits[rest] && total[s] <= cap && !(enemy[low] & rest);
    }
    for (int s = 1; s < full; s++) {
        int low = s & -s, rest = s ^ low, found = n;
        for (int sub = rest;; sub = (sub - 1) & rest) {
            if (fits[sub | low]) found = min(found, best[rest ^ sub] + 1);
            if (!sub) break;
        }
        best[s] = found;  // viz: set
    }
    return best[full - 1];
}

int main() {
    int n, m;
    long long cap;
    cin >> n >> m >> cap;
    vector<long long> weight(n);
    for (auto& x : weight) cin >> x;
    vector<pair<int, int>> pairs(m);
    for (auto& p : pairs) cin >> p.first >> p.second;
    cout << fewestBags(weight, cap, pairs) << '\n';
    return 0;
}
