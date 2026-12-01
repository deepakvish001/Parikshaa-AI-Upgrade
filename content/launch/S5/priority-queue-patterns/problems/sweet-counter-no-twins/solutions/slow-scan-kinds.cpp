#include <bits/stdc++.h>
using namespace std;

// Slow idea: follow the rule, but find the best kind for every spot by scanning all kinds.
// With 50000 kinds of 2 plates each, that is 100000 spots times 50000 kinds = 5 * 10^9 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n);
    long long total = 0;
    for (auto& x : left) {
        cin >> x;
        total += x;
    }
    vector<int> row;
    int prev = -1;
    for (long long s = 0; s < total; s++) {
        int best = -1;
        for (int k = 0; k < n; k++) {
            if (k != prev && left[k] > 0 && (best < 0 || left[k] > left[best])) best = k;
        }
        if (best < 0) {
            cout << -1 << '\n';
            return 0;
        }
        row.push_back(best + 1);
        left[best]--;
        prev = best;
    }
    for (size_t i = 0; i < row.size(); i++) cout << row[i] << (i + 1 < row.size() ? ' ' : '\n');
    return 0;
}
