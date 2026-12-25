#include <bits/stdc++.h>
using namespace std;

// expr is like "T|F&T". Return the number of bracketings that give T, mod 1000000007.
int yesWays(const string& expr) {
    const long long mod = 1000000007;
    int n = (expr.size() + 1) / 2;
    vector<vector<long long>> yes(n, vector<long long>(n, 0)), no = yes;
    for (int i = 0; i < n; i++) {
        yes[i][i] = expr[2 * i] == 'T';
        no[i][i] = 1 - yes[i][i];
    }
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i + len <= n; i++) {
            int j = i + len - 1;
            long long totalYes = 0, totalNo = 0;
            for (int k = i; k < j; k++) {
                long long a = yes[i][k], b = no[i][k];
                long long c = yes[k + 1][j], d = no[k + 1][j];
                long long every = (a + b) % mod * ((c + d) % mod) % mod;
                char rule = expr[2 * k + 1];
                long long good;
                if (rule == '&') good = a * c;
                else if (rule == '|') good = every - b * d % mod;
                else good = a * d + b * c;
                totalYes = (totalYes + good % mod) % mod;  // viz: split
                totalNo = (totalNo + (every - good) % mod) % mod;
            }
            yes[i][j] = totalYes;
            no[i][j] = totalNo;
        }
    }
    return yes[0][n - 1];
}

int main() {
    string expr;
    cin >> expr;
    cout << yesWays(expr) << '\n';
    return 0;
}
