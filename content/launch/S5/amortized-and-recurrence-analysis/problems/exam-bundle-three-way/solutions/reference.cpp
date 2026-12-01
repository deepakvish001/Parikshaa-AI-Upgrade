#include <bits/stdc++.h>
using namespace std;

// memo[n] = work(n). It is shared by all queries: work(n) never changes.
// Only numbers of the form n / (2^i * 3^j) are ever asked for, so the memo stays small.
unordered_map<long long, long long> memo;

// A bundle of n sheets: n minutes of its own, then the three smaller bundles.
// The answer for n = 10^15 is about 3.4 * 10^16, so it needs long long. The depth is at most about 50.
long long work(long long n) {
    if (n == 0) return 0;
    auto it = memo.find(n);
    if (it != memo.end()) return it->second;
    long long res = n + work(n / 2) + work(n / 3) + work(n / 6);
    memo[n] = res;  // viz: save
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    memo.reserve(1 << 19);
    string out;
    for (int q = 0; q < t; q++) {
        long long n;
        cin >> n;
        long long ans = work(n);  // viz: answer
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
