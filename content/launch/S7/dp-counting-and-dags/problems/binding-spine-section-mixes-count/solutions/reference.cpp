#include <bits/stdc++.h>
using namespace std;

// t holds the thickness of each kind. Return the number of mixes mod 1000000007.
int countMixes(int w, const vector<int>& t) {
    vector<long long> dp(w + 1, 0);
    dp[0] = 1;
    for (int size : t) {
        for (int x = size; x <= w; x++) {
            dp[x] = (dp[x] + dp[x - size]) % 1000000007;  // viz: add
        }
    }
    return (int)dp[w];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, n;
    cin >> w >> n;
    vector<int> t(n);
    for (int& v : t) cin >> v;
    cout << countMixes(w, t) << '\n';
    return 0;
}
