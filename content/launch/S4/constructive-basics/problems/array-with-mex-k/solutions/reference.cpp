#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        if (k > n) {
            // MEX = k needs all of 0, 1, ..., k - 1 on the board: k different numbers, but only n players.
            out += "-1\n";  // viz: impossible
            continue;
        }
        vector<long long> arr;
        for (long long v = 0; v < k; v++) arr.push_back(v);  // viz: must
        // The other n - k players wear k + 1: it is not k, so k stays missing, and it fills no gap below k.
        for (long long i = k; i < n; i++) arr.push_back(k + 1);  // viz: fill
        for (long long i = 0; i < n; i++) {
            out += to_string(arr[i]);
            out += (i + 1 < n ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
