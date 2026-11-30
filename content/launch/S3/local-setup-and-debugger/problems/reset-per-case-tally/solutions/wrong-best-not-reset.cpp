#include <bits/stdc++.h>
using namespace std;

// Bug: the counts are cleaned, but best_id and best_cnt are declared once, before the case
// loop. A case whose top count is lower than an earlier case's never beats the old best, so
// it prints the old winner again.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<int> cnt(1000001, 0);
    int t;
    cin >> t;
    string out;
    vector<int> votes;
    int best_id = 0, best_cnt = 0;
    while (t--) {
        int n;
        cin >> n;
        votes.resize(n);
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            votes[i] = v;
            cnt[v]++;
            if (cnt[v] > best_cnt || (cnt[v] == best_cnt && v < best_id)) {
                best_id = v;
                best_cnt = cnt[v];
            }
        }
        out += to_string(best_id) + ' ' + to_string(best_cnt) + '\n';
        for (int v : votes) cnt[v] = 0;
    }
    cout << out;
    return 0;
}
