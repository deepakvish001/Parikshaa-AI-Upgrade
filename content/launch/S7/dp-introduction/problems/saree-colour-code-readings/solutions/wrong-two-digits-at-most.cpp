#include <bits/stdc++.h>
using namespace std;

int countReadings(const string& slip, int lo, int hi) {
    int n = slip.size();
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long total = 0;
        int value = 0, place = 1;
        for (int size = 1; size <= 2 && size <= i; size++) {
            value += (slip[i - size] - '0') * place;
            place *= 10;
            if (slip[i - size] != '0' && value >= lo && value <= hi) total += ways[i - size];
        }
        ways[i] = total % 1000000007;  // viz: digit
    }
    return ways[n];
}

int main() {
    int lo, hi;
    string slip;
    cin >> lo >> hi >> slip;
    cout << countReadings(slip, lo, hi) << '\n';
    return 0;
}
