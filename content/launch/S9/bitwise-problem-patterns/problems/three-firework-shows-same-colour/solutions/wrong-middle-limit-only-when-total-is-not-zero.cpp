#include <bits/stdc++.h>
using namespace std;

// a[i] is the colour code of rocket i (0-indexed). Return the number of ways.
long long countShows(int n, int k, const vector<int>& a) {
    int total = 0;
    for (int code : a) total ^= code;
    if (total == 0) {
        long long zeros = 0, pref = 0;
        for (int j = 0; j < n - 1; j++) {
            pref ^= a[j];
            if (pref == 0) zeros++;
        }
        return zeros * (zeros - 1) / 2;
    }
    int now = 0, behind = 0;
    long long ready = 0, ways = 0;
    for (int j = 0; j < n - 1; j++) {
        now ^= a[j];  // viz: walk
        if (j >= k) {
            behind ^= a[j - k];
            if (behind == total) ready++;  // viz: ready
        }
        if (now == 0) ways += ready;
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countShows(n, k, a) << '\n';
    return 0;
}
