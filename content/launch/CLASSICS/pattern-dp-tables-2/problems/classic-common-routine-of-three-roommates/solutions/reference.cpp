#include <bits/stdc++.h>
using namespace std;

// Return the length of the longest subsequence that a, b and c all share.
int commonRoutine(const string& a, const string& b, const string& c) {
    int p = b.size(), q = c.size();
    vector<vector<int>> now(p + 1, vector<int>(q + 1, 0));
    for (char x : a) {
        vector<vector<int>> old = now;
        for (int j = 0; j < p; j++) {
            for (int k = 0; k < q; k++) {
                if (x == b[j] && x == c[k])
                    now[j + 1][k + 1] = old[j][k] + 1;  // viz: match
                else
                    now[j + 1][k + 1] = max(old[j + 1][k + 1], max(now[j][k + 1], now[j + 1][k]));
            }
        }
    }
    return now[p][q];
}

int main() {
    string a, b, c;
    cin >> a >> b >> c;
    cout << commonRoutine(a, b, c) << '\n';
    return 0;
}
