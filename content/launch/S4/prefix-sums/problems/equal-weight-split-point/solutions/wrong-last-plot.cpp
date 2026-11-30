#include <bits/stdc++.h>
using namespace std;

// Bug: does not stop at the first fair plot. It keeps looking and overwrites the answer, so
// when several plots are fair it prints the last one, not the first.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    int answer = -1;
    for (int i = 1; i <= n; i++) {
        if (pre[i - 1] == pre[n] - pre[i]) answer = i;
    }
    cout << answer << '\n';
    return 0;
}
