#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    const long long mod = 1000000007;
    int n, d;
    cin >> n >> d;
    vector<int> lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
    int top = 0;
    for (int x : hi) top = max(top, x);
    vector<long long> ways(top + 1, 0), pre(top + 1, 0);
    for (int v = lo[0]; v <= hi[0]; v++) ways[v] = 1;
    for (int i = 1; i < n; i++) {
        long long run = 0;
        for (int v = 0; v <= top; v++) {
            run = (run + ways[v]) % mod;
            pre[v] = run;
        }
        long long total = pre[top];
        vector<long long> cur(top + 1, 0);
        for (int v = lo[i]; v <= hi[i]; v++) {
            long long value = total;
            if (d > 0) {
                value = v >= d ? pre[v - d] : 0;
                // the difference of two remainders can be below zero
                if (v + d <= top) value += total - pre[v + d - 1];
            }
            cur[v] = value % mod;
        }
        ways = cur;
    }
    long long answer = 0;
    for (long long x : ways) answer = (answer + x) % mod;
    cout << answer << endl;
}
