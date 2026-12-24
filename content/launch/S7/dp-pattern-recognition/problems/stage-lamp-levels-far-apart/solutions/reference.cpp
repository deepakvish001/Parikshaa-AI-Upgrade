#include <bits/stdc++.h>
using namespace std;

int countShows(int d, const vector<int>& lo, const vector<int>& hi) {
    const int mod = 1000000007, top = 2000;
    vector<int> ways(top + 1, 0), pre(top + 1, 0), cur(top + 1, 0);
    for (int v = lo[0]; v <= hi[0]; v++) ways[v] = 1;
    for (size_t i = 1; i < lo.size(); i++) {
        int run = 0;
        for (int v = 0; v <= top; v++) {
            run = (run + ways[v]) % mod;
            pre[v] = run;
        }
        fill(cur.begin(), cur.end(), 0);
        for (int v = lo[i]; v <= hi[i]; v++) {
            long long value = run;
            if (d > 0) {
                value = v >= d ? pre[v - d] : 0;
                if (v + d <= top) value += run - pre[v + d - 1] + mod;
            }
            cur[v] = value % mod;  // viz: level
        }
        ways = cur;
    }
    long long answer = 0;
    for (int x : ways) answer += x;
    return answer % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
    cout << countShows(d, lo, hi) << '\n';
    return 0;
}
