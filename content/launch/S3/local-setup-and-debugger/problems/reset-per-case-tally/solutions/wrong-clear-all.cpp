#include <bits/stdc++.h>
using namespace std;

// Bug (speed): correct, but it cleans all 10^6 + 1 counters at the start of every case.
// 10^5 cases of 2 votes each mean 10^11 slots written, although only 2 * 10^5 votes exist.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    static int cnt[1000001];
    int t;
    cin >> t;
    string out;
    while (t--) {
        memset(cnt, 0, sizeof cnt);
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
