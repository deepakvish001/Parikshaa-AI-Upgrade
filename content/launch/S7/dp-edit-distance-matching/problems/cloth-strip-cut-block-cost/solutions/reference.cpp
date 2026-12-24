#include <bits/stdc++.h>
using namespace std;

long long cheapestRemake(const string& a, const string& b, long long c, long long o, long long e) {
    int m = b.size();
    const long long inf = 1000000000000000000LL;
    long long done = 0;
    vector<long long> row(m + 1, 0), cut(m + 1, inf);
    for (int j = 1; j <= m; j++) row[j] = o + j * e;
    for (int i = 1; i <= (int)a.size(); i++) {
        long long diag = row[0], stitch = inf;
        row[0] = o + i * e;
        for (int j = 1; j <= m; j++) {
            cut[j] = min(cut[j] + e, row[j] + o + e);
            stitch = min(stitch + e, row[j - 1] + o + e);
            long long best = diag + (a[i - 1] == b[j - 1] ? 0 : c);
            diag = row[j];
            row[j] = min({best, cut[j], stitch});
        }
        done = row[m];  // viz: row
    }
    return done;
}

int main() {
    string a, b;
    long long c, o, e;
    cin >> a >> b >> c >> o >> e;
    cout << cheapestRemake(a, b, c, o, e) << '\n';
    return 0;
}
