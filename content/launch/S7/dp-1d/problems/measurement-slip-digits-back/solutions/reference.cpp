#include <bits/stdc++.h>
using namespace std;

int countReadings(const string& s, long long lo, long long hi) {
    int n = s.size();
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long value = 0, power = 1, total = 0;
        for (int j = i - 1; j >= 0 && j >= i - 10; j--) {
            value += (s[j] - '0') * power;
            power *= 10;
            if (s[j] != '0' && value >= lo && value <= hi) total += ways[j];
        }
        ways[i] = total % 1000000007;  // viz: end
    }
    return ways[n];
}

int main() {
    long long lo, hi;
    string s;
    cin >> lo >> hi >> s;
    cout << countReadings(s, lo, hi) << '\n';
    return 0;
}
