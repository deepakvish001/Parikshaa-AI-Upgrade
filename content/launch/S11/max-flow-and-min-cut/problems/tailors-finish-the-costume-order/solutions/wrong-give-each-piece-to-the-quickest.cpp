#include <bits/stdc++.h>
using namespace std;

int main() {
    int k, w;
    cin >> k >> w;
    vector<int> need(k), order(k), knows(k, 0);
    vector<long long> ready(w), per(w);
    vector<string> can(w);
    for (int& x : need) cin >> x;
    for (int i = 0; i < w; i++) {
        cin >> ready[i] >> per[i] >> can[i];
        for (int j = 0; j < k; j++) knows[j] += can[i][j] == '1';
    }
    iota(order.begin(), order.end(), 0);
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return knows[a] < knows[b]; });
    vector<long long> at = ready;
    long long last = 0;
    for (int j : order) {
        if (!knows[j]) {
            cout << -1 << '\n';
            return 0;
        }
        for (int piece = 0; piece < need[j]; piece++) {
            int best = -1;
            for (int i = 0; i < w; i++)
                if (can[i][j] == '1' && (best < 0 || at[i] + per[i] < at[best] + per[best])) best = i;
            at[best] += per[best];
            last = max(last, at[best]);
        }
    }
    cout << last << '\n';
}
