#include <bits/stdc++.h>
using namespace std;

// Two prefix arrays: pre[i] = rain of days 1..i (long long: up to 10^14),
// wet[i] = wet days among days 1..i. Each question is then 2 subtractions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0);
    vector<int> wet(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
        wet[i] = wet[i - 1] + (x > 0 ? 1 : 0);                                 // viz: build
    }
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        long long total = pre[r] - pre[l - 1];
        int days = wet[r] - wet[l - 1];
        long long avg = days > 0 ? total / days : 0;
        out += to_string(total) + " " + to_string(avg) + "\n";                 // viz: answer
    }
    cout << out;
    return 0;
}
