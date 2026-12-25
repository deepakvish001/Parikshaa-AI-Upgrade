#include <bits/stdc++.h>
using namespace std;

long long shelfCost(const string& s, const string& t, long long p, long long q, long long w) {
    int n = s.size(), m = t.size();
    vector<long long> older(m + 1), last(m + 1), row(m + 1);
    for (int j = 0; j <= m; j++) last[j] = j * p;
    for (int i = 1; i <= n; i++) {
        row[0] = i * q;
        for (int j = 1; j <= m; j++) {
            long long best = last[j] + q;
            if (row[j - 1] + p < best) best = row[j - 1] + p;
            if (s[i - 1] == t[j - 1] && last[j - 1] < best) best = last[j - 1];
            if (i > 1 && j > 1 && s[i - 1] == t[j - 2] && s[i - 2] == t[j - 1] && older[j - 2] + w < best)
                best = older[j - 2] + w;
            row[j] = best;
        }
        older = last;
        last = row;  // viz: row
    }
    return last[m];
}

int main() {
    string s, t;
    long long p, q, w;
    cin >> s >> t >> p >> q >> w;
    cout << shelfCost(s, t, p, q, w) << '\n';
    return 0;
}
