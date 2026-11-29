#include <bits/stdc++.h>
using namespace std;

// Wrong: moves the leader on >=, so on a tie the larger id wins (in every booth and overall).
int leaderOf(const vector<long long>& a) {
    int best = 0;
    for (int j = 1; j < (int)a.size(); j++)
        if (a[j] >= a[best]) best = j;
    return best;
}

int main() {
    int b, m;
    cin >> b >> m;
    vector<long long> totals(m, 0), row(m);
    vector<int> won(m, 0);
    for (int i = 0; i < b; i++) {
        for (int j = 0; j < m; j++) cin >> row[j];
        for (int j = 0; j < m; j++) totals[j] += row[j];
        won[leaderOf(row)]++;
    }
    cout << leaderOf(totals) + 1 << '\n';
    for (int j = 0; j < m; j++) cout << won[j] << (j + 1 < m ? ' ' : '\n');
    return 0;
}
