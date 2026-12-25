#include <bits/stdc++.h>
using namespace std;

// tune holds the n tunes. Return the serial number of its pattern modulo 1000000007.
long long patternRank(int n, const vector<int>& tune) {
    const long long mod = 1000000007LL;
    map<int, int> names;
    vector<int> code(n), before(n);
    for (int i = 0; i < n; i++) {
        before[i] = (int)names.size();
        if (!names.count(tune[i])) {
            int next_name = (int)names.size() + 1;
            names[tune[i]] = next_name;
        }
        code[i] = names[tune[i]];
    }
    vector<long long> ways(n + 1, 1);
    long long rank = 1;
    for (int i = n - 1; i >= 0; i--) {
        rank = (rank + (code[i] - 1) * ways[before[i]]) % mod;  // viz: add
        ways.assign(n + 1, 1);
        for (int left = 1; left <= n - i; left++)
            for (int m = 0; m <= n - left; m++) ways[m] = (m * ways[m] + ways[m + 1]) % mod;
    }
    return rank;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tune(n);
    for (int& t : tune) cin >> t;
    cout << patternRank(n, tune) << '\n';
    return 0;
}
