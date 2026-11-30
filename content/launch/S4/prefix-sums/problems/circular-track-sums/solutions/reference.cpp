#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    // pre[i] = money from stalls 1..i; pre[0] = 0 so that pre[e] - pre[s - 1] works for s = 1 too.
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long v;
        cin >> v;
        pre[i] = pre[i - 1] + v;   // viz: pre
    }
    long long total = pre[n];
    string out;
    out.reserve((size_t)q * 16);
    for (int t = 0; t < q; t++) {
        long long s, k;
        cin >> s >> k;
        long long laps = k / n, rem = k % n;   // viz: split
        // The partial lap is the stalls s, s + 1, ..., e (rem stalls). Past n it wraps to stall 1.
        long long e = s + rem - 1, part;
        if (e <= n) part = pre[e] - pre[s - 1];
        else part = pre[n] - pre[s - 1] + pre[e - n];
        long long answer = laps * total + part;   // viz: answer
        out += to_string(answer);
        out += '\n';
    }
    cout << out;
    return 0;
}
