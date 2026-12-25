#include <bits/stdc++.h>
using namespace std;

// a[i] is the colour code of rocket i (0-indexed). Return the number of ways.
long long countShows(int n, int k, const vector<int>& a) {
    int total = 0;
    for (int code : a) total ^= code;
    int now = 0, behind = 0;
    long long ready = 0, ways = 0;
    for (int j = 0; j < n - 1; j++) {
        now ^= a[j];  // viz: walk
        if (j >= k - 1 && j - k + 1 >= 0) {
            behind ^= a[j - k + 1];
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
