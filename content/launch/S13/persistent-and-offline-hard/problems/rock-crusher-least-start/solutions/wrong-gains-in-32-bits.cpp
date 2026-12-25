#include <bits/stdc++.h>
using namespace std;

// h[0..n-1] are the hardnesses, tests holds {l, r}, 1-based. Return the answers.
vector<long long> leastStart(const vector<int>& h, const vector<pair<int, int>>& tests) {
    int n = h.size(), q = tests.size();
    vector<long long> need(q, 0), gained(q, 0);
    vector<int> before(n + 1, 0);  // before[i]: rocks of this group among the first i
    for (int low = 1; low <= 1000000; low *= 2) {
        vector<vector<int>> smallest(1);
        vector<long long> total(1, 0);
        for (int i = 0; i < n; i++) {
            if (h[i] >= low && h[i] < 2 * low) {
                smallest[0].push_back(h[i]);
                total.push_back(total.back() + h[i]);
            }
            before[i + 1] = smallest[0].size();
        }
        int many = smallest[0].size();
        for (int half = 1; 2 * half <= many; half *= 2) {
            const vector<int>& row = smallest.back();
            vector<int> wide(many - 2 * half + 1);
            for (int i = 0; i < (int)wide.size(); i++) wide[i] = min(row[i], row[i + half]);
            smallest.push_back(move(wide));
        }
        for (int j = 0; j < q; j++) {
            int a = before[tests[j].first - 1], b = before[tests[j].second];
            if (a == b) continue;
            int t = 31 - __builtin_clz(b - a);
            long long first = min(smallest[t][a], smallest[t][b - (1 << t)]);
            need[j] = max(need[j], first - gained[j]);  // viz: group
            gained[j] = (int)(gained[j] + total[b] - total[a]);
        }
    }
    return need;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    vector<pair<int, int>> tests(q);
    for (auto& t : tests) cin >> t.first >> t.second;
    for (long long a : leastStart(h, tests)) cout << a << '\n';
    return 0;
}
