#include <bits/stdc++.h>
using namespace std;

// Wrong greedy: sends the n students with the smallest cost to A to centre A, ignoring what they
// would pay at B. A student who is cheap at A but even cheaper at B takes a seat at A for nothing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<long long, 2>> s(2 * n);
    for (auto& x : s) cin >> x[0] >> x[1];
    stable_sort(s.begin(), s.end(), [](auto& p, auto& q) { return p[0] < q[0]; });
    long long total = 0;
    for (int i = 0; i < 2 * n; i++) total += (i < n) ? s[i][0] : s[i][1];
    cout << total << '\n';
    return 0;
}
