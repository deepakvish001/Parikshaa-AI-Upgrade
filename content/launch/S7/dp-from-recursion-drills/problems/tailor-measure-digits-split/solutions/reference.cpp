#include <bits/stdc++.h>
using namespace std;

int splitWays(const string& s, int lo, int hi) {
    int n = s.size();
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long total = 0;
        for (int len = 1; len <= 3 && len <= i; len++) {
            if (s[i - len] == '0') continue;
            int value = stoi(s.substr(i - len, len));
            if (value >= lo && value <= hi) total += ways[i - len];
        }
        ways[i] = total % 1000000007;  // viz: prefix
    }
    return ways[n];
}

int main() {
    string s;
    int lo, hi;
    cin >> s >> lo >> hi;
    cout << splitWays(s, lo, hi) << '\n';
    return 0;
}
