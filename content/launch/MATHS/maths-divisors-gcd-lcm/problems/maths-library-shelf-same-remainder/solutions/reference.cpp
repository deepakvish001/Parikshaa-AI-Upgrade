#include <bits/stdc++.h>
using namespace std;

int common(int x, int y) {
    while (y) { int t = x % y; x = y; y = t; }
    return x;
}

vector<int> sameRemainder(const vector<int>& a, const vector<pair<int, int>>& queries) {
    int m = a.size() - 1;
    vector<vector<int>> table(1, vector<int>(m));
    for (int i = 0; i < m; i++) table[0][i] = abs(a[i + 1] - a[i]);
    for (int half = 1; 2 * half <= m; half *= 2) {
        const vector<int>& prev = table.back();
        vector<int> next(prev.size() - half);
        for (size_t i = 0; i < next.size(); i++) next[i] = common(prev[i], prev[i + half]);
        table.push_back(next);
    }
    vector<int> answers;
    for (auto& query : queries) {
        int l = query.first, r = query.second;
        int length = r - l, g = 0;
        if (length > 0) {
            int k = 31 - __builtin_clz(length);
            g = common(table[k][l - 1], table[k][r - 1 - (1 << k)]);
        }
        answers.push_back(g); // viz: ask
    }
    return answers;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int g : sameRemainder(a, queries)) cout << g << "\n";
}
