#include <bits/stdc++.h>
using namespace std;

// log holds the n place codes. Return the count modulo 1000000007.
long long countTheories(int n, const vector<int>& log) {
    const long long mod = 1000000007;
    vector<long long> end(100001, 0);
    long long total = 0;
    for (int code : log) {
        long long fresh = (1 + total - end[code] + mod) % mod;
        total = (total - end[code] + fresh + mod) % mod;  // viz: add
        end[code] = fresh;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> log(n);
    for (int& v : log) cin >> v;
    cout << countTheories(n, log) << '\n';
    return 0;
}
