#include <bits/stdc++.h>
using namespace std;

// Return a string of 'L' and 'R' for the weights 1, 3, ..., 2n-1, or "-1".
string splitWeights(int n, long long d) {
    long long total = (long long)n * n;
    if (llabs(d) > total || (total + d) % 2 != 0) return "-1";
    long long left = (total + d) / 2;
    if (left == 2 || left == total - 2) return "-1";
    string pans(n, 'R');
    for (int i = n - 1; i >= 0; i--) {
        long long w = 2 * i + 1;
        if (w <= left && left - w != 2) {  // viz: weigh
            pans[i] = 'L';
            left -= w;
        }
    }
    return pans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long d;
        cin >> n >> d;
        cout << splitWeights(n, d) << '\n';
    }
    return 0;
}
