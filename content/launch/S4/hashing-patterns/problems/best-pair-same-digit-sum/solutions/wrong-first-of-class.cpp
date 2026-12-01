#include <bits/stdc++.h>
using namespace std;

// Bug: remembers the first value seen for each digit sum instead of the largest, so a later,
// bigger value of the same digit sum is never used as a partner.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<int, long long> first;
    long long ans = -1;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        int s = 0;
        for (long long y = x; y > 0; y /= 10) s += y % 10;
        auto it = first.find(s);
        if (it != first.end()) ans = max(ans, it->second + x);
        else first[s] = x;
    }
    cout << ans << '\n';
    return 0;
}
