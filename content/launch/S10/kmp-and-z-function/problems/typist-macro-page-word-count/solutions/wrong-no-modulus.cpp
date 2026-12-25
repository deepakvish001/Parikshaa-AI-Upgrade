#include <bits/stdc++.h>
using namespace std;

// Macro v (1..q): kind[v] is 'L' (left[v] = letter, a = 0) or 'C' (macros left[v], right[v]).
long long countInPage(int q, const vector<char>& kind, const vector<int>& left, const vector<int>& right, const string& p) {
    const long long mod = 1000000007;
    int m = p.size();
    vector<array<int, 26>> step(m + 1);
    step[0].fill(0);
    step[0][p[0] - 'a'] = 1;
    for (int state = 1, fall = 0; state <= m; state++) {
        step[state] = step[fall];
        if (state < m) {
            step[state][p[state] - 'a'] = state + 1;
            fall = step[fall][p[state] - 'a'];
        }
    }
    vector<vector<int>> end(q + 1, vector<int>(m + 1));
    vector<vector<long long>> found(q + 1, vector<long long>(m + 1));
    for (int v = 1; v <= q; v++) {
        if (kind[v] == 'L') {
            for (int s = 0; s <= m; s++) {
                end[v][s] = step[s][left[v]];
                found[v][s] = end[v][s] == m;
            }
        } else {
            int i = left[v], j = right[v];
            vector<int> leave(m + 1);
            vector<long long> total(m + 1);
            for (int s = 0; s <= m; s++) {
                int mid = end[i][s];
                leave[s] = end[j][mid];
                total[s] = (long long)((unsigned long long)found[i][s] + (unsigned long long)found[j][mid]);
            }
            end[v] = leave;
            found[v] = total;  // viz: glue
        }
    }
    return (long long)((unsigned long long)found[q][0] % mod);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<char> kind(q + 1);
    vector<int> left(q + 1, 0), right(q + 1, 0);
    for (int v = 1; v <= q; v++) {
        cin >> kind[v];
        if (kind[v] == 'L') {
            char x;
            cin >> x;
            left[v] = x - 'a';
        } else {
            cin >> left[v] >> right[v];
        }
    }
    string p;
    cin >> p;
    cout << countInPage(q, kind, left, right, p) << '\n';
    return 0;
}
