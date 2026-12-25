#include <bits/stdc++.h>
using namespace std;

// Return the number of rides with a total divisible by k.
long long countRides(long long k, const vector<int>& c) {
    int n = c.size();
    vector<long long> pre(2 * n + 1, 0);
    for (int j = 0; j < 2 * n; j++) pre[j + 1] = ((pre[j] + c[j % n]) % k + k) % k;
    map<long long, int> window;
    for (int j = 1; j <= n; j++) window[pre[j]]++;
    long long rides = 0;
    for (int s = 0; s < n; s++) {
        rides += window[pre[s]];  // viz: start
        window[pre[s + 1]]--;
        if (s + n + 1 <= 2 * n) window[pre[s + n + 1]]++;
    }
    return rides;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << countRides(k, c) << '\n';
    return 0;
}
