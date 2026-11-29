#include <bits/stdc++.h>
using namespace std;

// Index of the biggest value. We move only on a strictly bigger value,
// so on a tie the smaller index stays the leader.
int leaderOf(const vector<long long>& a) {
    int best = 0;
    for (int j = 1; j < (int)a.size(); j++)
        if (a[j] > a[best]) best = j;
    return best;
}

// Add one booth: its votes go into the totals, and its leader wins one more booth.
void addBooth(vector<long long>& totals, vector<int>& won, const vector<long long>& row) {
    for (int j = 0; j < (int)row.size(); j++) totals[j] += row[j];
    int leader = leaderOf(row);
    won[leader]++;  // viz: booth
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int b, m;
    cin >> b >> m;
    vector<long long> totals(m, 0), row(m);
    vector<int> won(m, 0);
    for (int i = 0; i < b; i++) {
        for (int j = 0; j < m; j++) cin >> row[j];
        addBooth(totals, won, row);
    }
    int winner = leaderOf(totals);  // viz: winner
    string out = to_string(winner + 1) + "\n";
    for (int j = 0; j < m; j++) {
        if (j > 0) out += ' ';
        out += to_string(won[j]);
    }
    out += '\n';
    cout << out;
    return 0;
}
