#include <bits/stdc++.h>
using namespace std;

// n reaches 10^10 and 4n reaches 4 * 10^10: every byte count is long long.
// A bit array needs ceil(n / 8) bytes = (n + 7) / 8 in whole numbers.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int q = 0; q < t; q++) {
        long long n, m;
        cin >> n >> m;
        long long limit = m * (1LL << 20);                                        // viz: limit
        long long intBytes = 4 * n, byteBytes = n, bitBytes = (n + 7) / 8;        // viz: sizes
        string plan;
        if (intBytes <= limit) plan = "INT";
        else if (byteBytes <= limit) plan = "BYTE";
        else if (bitBytes <= limit) plan = "BIT";
        else plan = "NONE";
        out += plan + "\n";                                                       // viz: plan
    }
    cout << out;
    return 0;
}
