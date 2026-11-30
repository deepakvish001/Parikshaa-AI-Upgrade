#include <bits/stdc++.h>
using namespace std;

// Return an array cnt with m + 1 boxes, where cnt[c] is the number of votes for candidate c.
// Box 0 is not used.
vector<int> countVotes(const vector<int>& votes, int m) {
    vector<int> cnt(m + 1, 0);
    // TODO: your code here
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> votes(n);
    for (int i = 0; i < n; i++) cin >> votes[i];
    vector<int> cnt = countVotes(votes, m);
    string out;
    for (int c = 1; c <= m; c++) {
        if (c > 1) out += ' ';
        out += to_string(cnt[c]);
    }
    out += '\n';
    cout << out;
    return 0;
}
