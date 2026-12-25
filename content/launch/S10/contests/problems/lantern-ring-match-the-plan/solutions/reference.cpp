#include <bits/stdc++.h>
using namespace std;

// Return {number of good turns, fewest presses}, or {0, -1}.
pair<int, int> lanternTurns(int n, int m, const vector<int>& a, const vector<int>& b) {
    vector<int> da(n), db(n), fail(n, 0);
    for (int i = 0; i < n; i++) {
        da[i] = (a[(i + 1) % n] - a[i] + m) % m;
        db[i] = (b[(i + 1) % n] - b[i] + m) % m;
    }
    for (int i = 1, k = 0; i < n; i++) {
        while (k > 0 && db[i] != db[k]) k = fail[k - 1];
        if (db[i] == db[k]) k++;
        fail[i] = k;
    }
    int good = 0, best = -1;
    for (int j = 0, k = 0; j < 2 * n - 1; j++) {
        int d = da[j % n];
        while (k > 0 && d != db[k]) k = fail[k - 1];
        if (d == db[k]) k++;  // viz: match
        if (k == n) {
            int r = j - n + 1;
            int x = (b[0] - a[r] + m) % m;
            good++;  // viz: found
            best = best < 0 ? x : std::min(best, x);
            k = fail[k - 1];
        }
    }
    return {good, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(n);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    auto [good, best] = lanternTurns(n, m, a, b);
    cout << good << ' ' << best << '\n';
    return 0;
}
