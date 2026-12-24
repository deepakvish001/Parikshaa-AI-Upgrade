#include <bits/stdc++.h>
using namespace std;

// returns {shortest length, number of different shortest garlands mod 1e9+7}
pair<int, int> countGarlands(const string& a, const string& b) {
    const int mod = 1000000007;
    int m = b.size();
    vector<int> len(m + 1), ways(m + 1, 1);
    for (int j = 0; j <= m; j++) len[j] = j;
    for (int i = 1; i <= (int)a.size(); i++) {
        int dl = len[0], dw = ways[0];
        len[0] = i;
        for (int j = 1; j <= m; j++) {
            int ul = len[j], uw = ways[j];
            if (a[i - 1] == b[j - 1]) {
                len[j] = dl + 1;
                ways[j] = dw;
            } else if (ul < len[j - 1]) {
                len[j] = ul + 1;
            } else if (len[j - 1] < ul) {
                len[j] = len[j - 1] + 1;
                ways[j] = ways[j - 1];
            } else {
                len[j] = ul + 1;
                ways[j] = (uw + ways[j - 1]) % mod;
            }
            dl = ul;
            dw = uw;
        }
        int total = ways[m];  // viz: row
        (void)total;
    }
    return {len[m], ways[m]};
}

int main() {
    string a, b;
    cin >> a >> b;
    auto [length, ways] = countGarlands(a, b);
    cout << length << ' ' << ways << '\n';
    return 0;
}
