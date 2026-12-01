#include <bits/stdc++.h>
using namespace std;

// Days l+1..r have total P[r] - P[l]. For each end r we want the largest l < r with
// P[l] <= P[r] - k. int[] deque of prefix indices whose P values rise front to back.
// Returns {length, first day} of the shortest streak (earliest on ties), or {-1, -1}.
pair<int, int> shortestStreak(const vector<int>& a, long long k) {
    int n = a.size();
    vector<long long> pre(n + 1, 0);  // sums reach 10^10: 64 bits
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    vector<int> dq(n + 1);
    int head = 0, tail = 0;
    dq[tail++] = 0;
    int bestLen = -1, bestStart = -1;
    for (int r = 1; r <= n; r++) {
        while (tail > head && pre[r] - pre[dq[head]] >= k) {
            int l = dq[head++];  // l is done: a later end would only make a longer streak
            if (bestLen == -1 || r - l < bestLen) {
                bestLen = r - l;
                bestStart = l + 1;  // viz: found
            }
        }
        while (tail > head && pre[dq[tail - 1]] >= pre[r]) tail--;  // lower and closer start wins
        dq[tail++] = r;  // viz: push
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
