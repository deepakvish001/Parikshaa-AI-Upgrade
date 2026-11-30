#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& x : a) cin >> x;
    // pre[i] = total of plots 1..i; pre[0] = 0. Totals reach 7 * 10^13, so long long.
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        pre[i] = pre[i - 1] + a[i - 1];   // viz: build
    }
    int answer = -1;
    for (int i = 1; i <= n; i++) {
        // Plot i goes to the school: it is on neither side.
        long long left = pre[i - 1];          // plots 1..i-1
        long long right = pre[n] - pre[i];    // plots i+1..n
        if (left == right) {   // viz: check
            answer = i;
            break;                            // the first fair plot, so stop here
        }
    }
    cout << answer << '\n';
    return 0;
}
