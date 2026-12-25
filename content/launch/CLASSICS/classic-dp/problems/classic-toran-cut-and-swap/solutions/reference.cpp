#include <bits/stdc++.h>
using namespace std;

bool canRetie(const string& s, const string& t) {
    int n = s.size();
    static bool ok[31][31][31];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) ok[1][i][j] = s[i] == t[j];
    for (int size = 2; size <= n; size++)
        for (int i = 0; i + size <= n; i++)
            for (int j = 0; j + size <= n; j++) {
                bool res = false;
                for (int k = 1; k < size && !res; k++) {
                    int rest = size - k;
                    res = (ok[k][i][j] && ok[rest][i + k][j + k]) || (ok[k][i][j + rest] && ok[rest][i + k][j]);
                }
                ok[size][i][j] = res;  // viz: piece
            }
    return ok[n][0][0];
}

int main() {
    string s, t;
    cin >> s >> t;
    cout << (canRetie(s, t) ? "YES" : "NO") << '\n';
    return 0;
}
