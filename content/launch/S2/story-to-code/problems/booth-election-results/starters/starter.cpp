#include <bits/stdc++.h>
using namespace std;

// Return the index of the biggest value in a. On a tie, the smaller index wins.
int leaderOf(const vector<long long>& a) {
    // TODO: your code here
    return 0;
}

// Add one booth: add row[j] to totals[j] for every candidate j,
// and give one more booth to the leader of row (use leaderOf).
void addBooth(vector<long long>& totals, vector<int>& won, const vector<long long>& row) {
    // TODO: your code here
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
    int winner = leaderOf(totals);
    string out = to_string(winner + 1) + "\n";
    for (int j = 0; j < m; j++) {
        if (j > 0) out += ' ';
        out += to_string(won[j]);
    }
    out += '\n';
    cout << out;
    return 0;
}
