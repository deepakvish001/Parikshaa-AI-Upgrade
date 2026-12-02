#include <bits/stdc++.h>
using namespace std;

// Correct but slow: tries every (A child, B child) pair and compares 26 letter counts.
// n * m pairs is up to 10^10.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    string t;
    cin >> t;
    auto countTiles = [](const string& w) {
        array<int, 26> cnt{};
        for (char ch : w) cnt[ch - 'a']++;
        return cnt;
    };
    array<int, 26> tcount = countTiles(t);
    vector<array<int, 26>> A(n), B(m);
    for (int i = 0; i < n; i++) {
        string w;
        cin >> w;
        A[i] = countTiles(w);
    }
    for (int j = 0; j < m; j++) {
        string w;
        cin >> w;
        B[j] = countTiles(w);
    }
    long long ans = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            bool same = true;
            for (int ch = 0; ch < 26; ch++)
                if (A[i][ch] + B[j][ch] != tcount[ch]) same = false;
            if (same) ans++;
        }
    cout << ans << "\n";
    return 0;
}
