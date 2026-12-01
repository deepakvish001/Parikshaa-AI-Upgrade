#include <bits/stdc++.h>
using namespace std;

// 1 counting array for all ids 1..10^6, made once. Cleaning all of it for every case would be
// 10^5 cases * 10^6 slots, far too slow, so each case sets back to 0 only the slots it used.
// best_id and best_cnt are declared INSIDE the case loop, so they start fresh every case.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int MAXID = 1000000;
    vector<int> cnt(MAXID + 1, 0);
    int t;
    cin >> t;
    string out;
    vector<int> votes;
    while (t--) {
        int n;
        cin >> n;
        votes.resize(n);
        int best_id = 0, best_cnt = 0;
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            votes[i] = v;
            cnt[v]++;
            int c = cnt[v];                                                    // viz: count
            if (c > best_cnt || (c == best_cnt && v < best_id)) {
                best_id = v;
                best_cnt = c;
            }
        }
        out += to_string(best_id) + ' ' + to_string(best_cnt) + '\n';         // viz: answer
        for (int v : votes) cnt[v] = 0;                                        // viz: clear
    }
    cout << out;
    return 0;
}
