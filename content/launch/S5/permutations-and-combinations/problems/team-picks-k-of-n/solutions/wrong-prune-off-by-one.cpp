#include <bits/stdc++.h>
using namespace std;

int pickTeams(int n, int k, int start, vector<int>& cur, string& lines) {
    if ((int)cur.size() == k) {
        for (int i = 0; i < k; i++) {
            if (i > 0) lines += ' ';
            lines += to_string(cur[i]);
        }
        lines += '\n';
        return 1;
    }
    int need = k - (int)cur.size();
    int ways = 0;
    // Wrong: the prune bound is one too small. p = n - need + 1 still leaves exactly
    // need - 1 players after it, but this loop stops before it, so every team that uses it is lost.
    for (int p = start; p <= n - need; p++) {
        cur.push_back(p);
        ways += pickTeams(n, k, p + 1, cur, lines);
        cur.pop_back();
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> cur;
    string lines;
    int count = pickTeams(n, k, 1, cur, lines);
    lines += to_string(count) + "\n";
    cout << lines;
    return 0;
}
