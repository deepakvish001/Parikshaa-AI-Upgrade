#include <bits/stdc++.h>
using namespace std;

// Return the largest total with at most k heats and the rest after each.
long long bestPoints(const vector<int>& p, const vector<int>& r, int k) {
    int n = p.size();
    vector<long long> fewer(n + 1, 0), row(n + 1, 0);
    for (int swims = 1; swims <= k; swims++) {
        for (int i = n - 1; i >= 0; i--) {
            long long swim = p[i] + fewer[std::min(n, i + r[i] + 1)];
            row[i] = std::max(row[i + 1], swim);  // viz: heat
        }
        fewer = row;
    }
    return fewer[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> p(n), r(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> r[i];
    cout << bestPoints(p, r, k) << '\n';
    return 0;
}
