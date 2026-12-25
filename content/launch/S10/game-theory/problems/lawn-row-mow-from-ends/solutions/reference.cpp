#include <bits/stdc++.h>
using namespace std;

// a[i]: minutes for patch i. Return the number of stretches the starter loses.
long long lostStretches(const vector<int>& a, long long p, long long q) {
    int n = a.size();
    vector<long long> s(n + 1, 0);
    for (int i = 0; i < n; i++) s[i + 1] = s[i] + a[i];
    vector<vector<int>> col(n + 2, vector<int>(n + 1, 0));
    col[n][n] = 1;
    long long total = 0;
    int lo = n + 1, hi = n + 1;
    vector<int> cnt(n + 2, 0);
    for (int i = n - 1; i >= 0; i--) {
        while (lo > i + 1 && s[lo - 1] >= s[i] + p) lo--;
        while (hi > i + 1 && s[hi - 1] > s[i] + q) hi--;
        col[i][i] = 1;
        cnt[i] = 0;
        cnt[i + 1] = 1;
        int x = i, y = i;
        for (int j = i + 1; j <= n; j++) {
            while (x < j && s[x] < s[j] - q) x++;
            while (s[y] <= s[j] - p) y++;
            int lost = (col[lo][j] > col[hi][j] || cnt[y] > cnt[x]) ? 0 : 1;
            total += lost;  // viz: state
            cnt[j + 1] = cnt[j] + lost;
            col[i][j] = col[i + 1][j] + lost;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p, q;
    cin >> n >> p >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << lostStretches(a, p, q) << '\n';
    return 0;
}
