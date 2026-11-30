#include <bits/stdc++.h>
using namespace std;

// Bug: the counting array is made once, as big as the largest id of the FIRST case. It is
// cleaned correctly, but a later case with a bigger id writes cnt[v] far past the end of the
// vector: memory that belongs to something else, or to nobody (then the program crashes).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<int> cnt;
    string out;
    vector<int> votes;
    while (t--) {
        int n;
        cin >> n;
        votes.resize(n);
        for (int i = 0; i < n; i++) cin >> votes[i];
        if (cnt.empty()) cnt.assign(*max_element(votes.begin(), votes.end()) + 1, 0);
        int best_id = 0, best_cnt = 0;
        for (int v : votes) {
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
