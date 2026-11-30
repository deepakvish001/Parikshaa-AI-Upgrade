#include <bits/stdc++.h>
using namespace std;

int pickTeams(int n, int k, int start, vector<int>& cur, string& lines) {
    // Base case: the team has k players, so cur is one finished team.
    if ((int)cur.size() == k) {
        for (int i = 0; i < k; i++) {
            if (i > 0) lines += ' ';
            lines += to_string(cur[i]);
        }
        lines += '\n';  // viz: leaf
        return 1;
    }
    int need = k - (int)cur.size();
    int ways = 0;
    // Leap of faith: the call below lists every team that starts with cur + [p], in order.
    // Only players after the last pick are tried (start), so a team never repeats in another order.
    // Prune: p needs need - 1 more players after it, so p goes up to n - need + 1 only.
    for (int p = start; p <= n - need + 1; p++) {
        cur.push_back(p);  // viz: pick
        ways += pickTeams(n, k, p + 1, cur, lines);
        // Backtrack: drop p, so the next p is tried on the same place.
        cur.pop_back();
    }
    return ways;  // viz: ret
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
