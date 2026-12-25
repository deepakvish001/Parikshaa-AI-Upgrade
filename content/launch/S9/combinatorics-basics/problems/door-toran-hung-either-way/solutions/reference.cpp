#include <bits/stdc++.h>
using namespace std;

long long countTorans(int k, const string& s) {
    const long long MOD = 1000000007LL;
    int n = s.size();
    long long oneWay = 1, bothWays = 1, palins = 1;
    for (int i = 0; i < n; i++) {
        char a = s[i], b = s[n - 1 - i];
        if (a == '?') oneWay = oneWay * k % MOD;
        long long ways = (a == '?' && b == '?') ? k : (a == b || a == '?' || b == '?') ? 1 : 0;
        bothWays = bothWays * ways % MOD;  // viz: place
        if (i <= n - 1 - i) palins = palins * ways % MOD;
    }
    return ((2 * oneWay - bothWays + palins) % MOD + MOD) % MOD * ((MOD + 1) / 2) % MOD;
}

int main() {
    int n, k;
    string s;
    cin >> n >> k >> s;
    cout << countTorans(k, s) << '\n';
    return 0;
}
