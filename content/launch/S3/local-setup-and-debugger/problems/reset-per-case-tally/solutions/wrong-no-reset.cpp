#include <bits/stdc++.h>
using namespace std;

// Bug: the counting array is never cleaned between cases. The votes of case 1 are still in it
// when case 2 starts, so an id that appears in 2 cases gets the votes of both.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<int> cnt(1000001, 0);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        int best_id = 0, best_cnt = 0;
        for (int i = 0; i < n; i++) {
            int v;
            cin >> v;
            cnt[v]++;
            if (cnt[v] > best_cnt || (cnt[v] == best_cnt && v < best_id)) {
                best_id = v;
                best_cnt = cnt[v];
            }
        }
        out += to_string(best_id) + ' ' + to_string(best_cnt) + '\n';
    }
    cout << out;
    return 0;
}
