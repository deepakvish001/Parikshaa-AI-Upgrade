#include <bits/stdc++.h>
using namespace std;

long long bestEarning(const vector<int>& a, const vector<int>& b) {
    int n = a.size(), m = b.size();
    vector<long long> row(m + 1, 0);
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            long long best = 0;
            if (i > 0) best = row[j] + (long long)(i + j) * a[i - 1];
            if (j > 0) {
                long long other = row[j - 1] + (long long)(i + j) * b[j - 1];
                if (other > best) best = other;
            }
            row[j] = best;  // viz: cell
        }
    }
    return row[m];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << bestEarning(a, b) << '\n';
    return 0;
}
