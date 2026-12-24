#include <bits/stdc++.h>
using namespace std;

int countReadings(const string& slip) {
    int n = slip.size();
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        if (slip[i - 1] != '0') ways[i] = ways[i - 1];
        if (i >= 2) {
            int two = (slip[i - 2] - '0') * 10 + (slip[i - 1] - '0');
            if (two >= 10 && two <= 26) ways[i] = (ways[i] + ways[i - 2]) % 1000000007;
        }
        ways[i] += 0;  // viz: digit
    }
    return ways[n];
}

int main() {
    string slip;
    cin >> slip;
    cout << countReadings(slip) << '\n';
    return 0;
}
