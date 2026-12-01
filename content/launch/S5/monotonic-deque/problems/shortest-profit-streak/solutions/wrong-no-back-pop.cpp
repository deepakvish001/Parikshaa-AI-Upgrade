#include <bits/stdc++.h>
using namespace std;

pair<int, int> shortestStreak(const vector<int>& a, long long k) {
    int n = a.size();
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    deque<int> dq;
    dq.push_back(0);
    int bestLen = -1, bestStart = -1;
    for (int r = 1; r <= n; r++) {
        while (!dq.empty() && pre[r] - pre[dq.front()] >= k) {
            int l = dq.front();
            dq.pop_front();
            if (bestLen == -1 || r - l < bestLen) {
                bestLen = r - l;
                bestStart = l + 1;
            }
        }
        // BUG: never pops from the back, so the prefix values in the deque are not rising and
        // the front check stops at a high start while a lower, later start is hidden behind it
        dq.push_back(r);
    }
    return {bestLen, bestStart};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        vector<int> a(n);
        for (auto& x : a) cin >> x;
        pair<int, int> res = shortestStreak(a, k);
        if (res.first == -1) out += "-1\n";
        else out += to_string(res.first) + " " + to_string(res.second) + "\n";
    }
    cout << out;
    return 0;
}
