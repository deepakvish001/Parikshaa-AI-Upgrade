#include <bits/stdc++.h>
using namespace std;

vector<int> suspectLines(int n, int p, const vector<vector<int>>& ledger) {
    int m = ledger.size(), width = n + 1 + m;
    vector<vector<int>> rows(m, vector<int>(width, 0));
    for (int i = 0; i < m; i++) {
        for (int j = 0; j <= n; j++) rows[i][j] = ledger[i][j];
        rows[i][n + 1 + i] = 1;
    }
    int rank = 0;
    for (int col = 0; col < n; col++) {
        int pivot = rank;
        while (pivot < m && rows[pivot][col] == 0) pivot++;
        if (pivot == m) continue;
        swap(rows[rank], rows[pivot]);
        int inv = 1;
        for (int b = rows[rank][col], e = p - 2; e > 0; e >>= 1, b = b * b % p)
            if (e & 1) inv = inv * b % p;
        for (int r = rank + 1; r < m; r++) {
            int f = rows[r][col] * inv % p;  // viz: clear
            if (f == 0) continue;
            int g = p - f;
            for (int j = col; j < width; j++) rows[r][j] = (rows[r][j] + g * rows[rank][j]) % p;
        }
        rank++;
    }
    int bad = -1;
    for (int r = rank; r < m && bad < 0; r++)
        if (rows[r][n]) bad = r;
    vector<int> out;
    for (int i = 0; i < m; i++) {
        bool ok = true;
        if (bad >= 0) {
            int c = n + 1 + i;
            ok = rows[bad][c] != 0;
            for (int r = rank; r < m && ok; r++)
                ok = rows[r][n] * rows[bad][c] % p == rows[bad][n] * rows[r][c] % p;
        }
        if (ok) out.push_back(i + 1);  // viz: suspect
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, p;
    cin >> m >> n >> p;
    vector<vector<int>> ledger(m, vector<int>(n + 1));
    for (auto& line : ledger)
        for (int& x : line) cin >> x;
    vector<int> answer = suspectLines(n, p, ledger);
    cout << answer.size();
    for (int x : answer) cout << ' ' << x;
    cout << '\n';
    return 0;
}
