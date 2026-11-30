#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long v;
        cin >> v;
        pre[i] = pre[i - 1] + v;
    }
    for (int t = 0; t < q; t++) {
        long long s, k;
        cin >> s >> k;
        long long laps = k / n, rem = k % n;
        // Mistake: the last stall is found with % n, and "e < s" is read as "it wrapped".
        // When rem = 0 the walk is empty, but e = s - 1 < s, so a whole extra lap is added.
        long long e = (s + rem - 1) % n, part;
        if (e >= s) part = pre[e] - pre[s - 1];
        else part = pre[n] - pre[s - 1] + pre[e];
        cout << laps * pre[n] + part << '\n';
    }
    return 0;
}
