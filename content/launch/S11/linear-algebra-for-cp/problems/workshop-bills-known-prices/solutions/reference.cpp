#include <bits/stdc++.h>
using namespace std;

vector<int> knownPrices(int n, const vector<vector<int>>& bills) {
    const int P = 10007;
    vector<vector<int>> rows(n);
    vector<char> alone(n, 0);
    vector<int> out;
    int known = 0;
    for (const auto& bill : bills) {
        vector<int> row = bill;
        for (int c = 0; c < n; c++) {
            if (rows[c].empty() || row[c] == 0) continue;
            int f = P - row[c];
            for (int j = 0; j <= n; j++) row[j] = (row[j] + f * rows[c][j]) % P;
        }
        int pivot = 0;
        while (pivot < n && row[pivot] == 0) pivot++;
        if (pivot == n) {
            out.push_back(row[n] ? -1 : known);
            continue;
        }
        int inv = 1;
        for (int b = row[pivot], e = P - 2; e > 0; e >>= 1, b = b * b % P)
            if (e & 1) inv = inv * b % P;
        for (int j = 0; j <= n; j++) row[j] = row[j] * inv % P;
        for (int c = 0; c < n; c++) {
            if (rows[c].empty() || rows[c][pivot] == 0) continue;
            int f = P - rows[c][pivot];
            for (int j = 0; j <= n; j++) rows[c][j] = (rows[c][j] + f * row[j]) % P;  // viz: clean
        }
        rows[pivot] = row;
        known = 0;
        for (int c = 0; c < n; c++) {
            if (rows[c].empty()) continue;
            int nonzero = 0;
            for (int j = 0; j < n; j++) nonzero += rows[c][j] != 0;
            if (nonzero == 1) known++;
        }
        out.push_back(known);  // viz: report
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> bills(m, vector<int>(n + 1));
    for (auto& bill : bills)
        for (int& x : bill) cin >> x;
    for (int x : knownPrices(n, bills)) cout << x << ' ';
    cout << '\n';
    return 0;
}
