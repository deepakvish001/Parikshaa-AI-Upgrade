#include <bits/stdc++.h>
using namespace std;

// One box per candidate number. Box 0 is never used, so we make m + 1 boxes:
// then box m exists and candidate c lives in box c.
vector<int> countVotes(const vector<int>& votes, int m) {
    vector<int> cnt(m + 1, 0);
    for (int i = 0; i < (int)votes.size(); i++) {
        int v = votes[i];
        cnt[v]++;  // viz: add
    }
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
