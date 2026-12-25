#include <bits/stdc++.h>
using namespace std;

// log holds the n place codes. Return the count modulo 1000000007.
long long countTheories(int n, const vector<int>& log) {
    const long long mod = 1000000007;
    vector<long long> end(100001, 0);
    long long total = 0;
    for (int code : log) {
        long long fresh = 1;
        for (int other = 0; other <= 100000; other++) {
            if (other != code) fresh = (fresh + end[other]) % mod;
        }
        end[code] = fresh;
        total = 0;
        for (int other = 0; other <= 100000; other++) total = (total + end[other]) % mod;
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
