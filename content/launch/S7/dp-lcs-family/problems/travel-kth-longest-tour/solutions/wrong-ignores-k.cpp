#include <bits/stdc++.h>
using namespace std;

string kthTour(const string& a, const string& b, long long k) {
    int n = a.size(), m = b.size();
    const long long cap = 2000000000000LL;
    auto places = [](const string& s) {
        vector<array<int, 26>> t(s.size() + 1);
        t[s.size()].fill(-1);
        for (int i = (int)s.size() - 1; i >= 0; i--) {
            t[i] = t[i + 1];
            t[i][s[i] - 'a'] = i;
        }
        return t;
    };
    auto na = places(a), nb = places(b);
    vector<vector<int>> len(n + 1, vector<int>(m + 1, 0));
    for (int i = n - 1; i >= 0; i--)
        for (int j = m - 1; j >= 0; j--)
            len[i][j] = a[i] == b[j] ? len[i + 1][j + 1] + 1 : max(len[i + 1][j], len[i][j + 1]);
    vector<vector<long long>> ways(n + 1, vector<long long>(m + 1, 1));
    for (int i = n - 1; i >= 0; i--) {
        for (int j = m - 1; j >= 0; j--) {
            if (!len[i][j]) continue;
            long long total = 0;
            for (int c = 0; c < 26; c++) {
                int p = na[i][c], q = nb[j][c];
                if (p >= 0 && q >= 0 && len[p + 1][q + 1] + 1 == len[i][j]) total += ways[p + 1][q + 1];
            }
            ways[i][j] = min(total, cap);
        }
        long long filled = ways[i][0];  // viz: row
        (void)filled;
    }
    if (len[0][0] == 0 || k > ways[0][0]) return "-1";
    k = 1;
    string tour;
    int i = 0, j = 0;
    while (len[i][j]) {
        for (int c = 0; c < 26; c++) {
            int p = na[i][c], q = nb[j][c];
            if (p < 0 || q < 0 || len[p + 1][q + 1] + 1 != len[i][j]) continue;
            if (k > ways[p + 1][q + 1]) {
                k -= ways[p + 1][q + 1];
            } else {
                tour += char('a' + c);
                i = p + 1;
                j = q + 1;
                break;
            }
        }
    }
    return tour;
}

int main() {
    string a, b;
    long long k;
    cin >> a >> b >> k;
    cout << kthTour(a, b, k) << '\n';
    return 0;
}
