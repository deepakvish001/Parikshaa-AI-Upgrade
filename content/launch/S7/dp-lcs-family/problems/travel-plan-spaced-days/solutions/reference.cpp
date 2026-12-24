#include <bits/stdc++.h>
using namespace std;

int tripWays(const string& s, const string& t, int lo, int hi) {
    const long long mod = 1000000007;
    int n = s.size();
    vector<long long> ways(n, 0), total(n + 1, 0);
    for (int i = 0; i < n; i++) ways[i] = s[i] == t[0];
    for (int k = 1; k < (int)t.size(); k++) {
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + ways[i];
        std::fill(ways.begin(), ways.end(), 0);
        for (int i = lo; i < n; i++) {
            if (s[i] == t[k]) {
                ways[i] = (total[i - lo + 1] - total[i > hi ? i - hi : 0]) % mod;  // viz: add
            }
        }
    }
    long long answer = 0;
    for (long long w : ways) answer = (answer + w) % mod;
    return (int)answer;
}

int main() {
    int lo, hi;
    string s, t;
    cin >> lo >> hi >> s >> t;
    cout << tripWays(s, t, lo, hi) << '\n';
    return 0;
}
