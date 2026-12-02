#include <bits/stdc++.h>
using namespace std;

// Bug: when fewer than m - 1 pairs are left, it puts the value rest next instead of rest + 1.
// The value rest has only rest - 1 smaller values after it, and for rest = 0 it prints 0,
// a number that is not a student at all (and then 1..m as well: n + 1 numbers).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        long long n, k;
        cin >> n >> k;
        if (k > n * (n - 1) / 2) {
            out += "-1\n";
            continue;
        }
        vector<long long> line;
        long long m = n, rest = k;
        while (m > 0 && rest >= m - 1) {
            rest -= m - 1;
            line.push_back(m);
            m--;
        }
        if (m > 0) {
            line.push_back(rest);
            for (long long v = 1; v <= m; v++)
                if (v != rest) line.push_back(v);
        }
        for (size_t i = 0; i < line.size(); i++) {
            if (i) out += ' ';
            out += to_string(line[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
