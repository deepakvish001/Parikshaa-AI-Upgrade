#include <bits/stdc++.h>
using namespace std;

long long bestMatch(int d, const vector<int>& a, const vector<int>& b) {
    int m = b.size();
    vector<long long> row(m + 1, 0);
    long long best = 0;
    for (int x : a) {
        long long diag = 0;
        for (int j = 1; j <= m; j++) {
            long long above = row[j];
            long long now = max(above, row[j - 1]);
            int g = abs(x - b[j - 1]);
            if (g <= d) now = max(now, diag + d + 1 - g);
            row[j] = now;
            diag = above;
        }
        best = row[m];  // viz: frame
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d;
    cin >> n >> m >> d;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << bestMatch(d, a, b) << '\n';
    return 0;
}
