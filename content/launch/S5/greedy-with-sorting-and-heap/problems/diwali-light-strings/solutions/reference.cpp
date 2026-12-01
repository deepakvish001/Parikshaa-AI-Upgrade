#include <bits/stdc++.h>
using namespace std;

// Greedy check on sorted positions: start a string at the first dark house and stretch it
// as far as it goes; the next house past its end starts the next string.
int stringsNeeded(const vector<long long>& xs, long long length) {
    int count = 1;
    long long start = xs[0];
    for (long long v : xs) {
        if (v > start + length) {
            count++;
            start = v;
        }
    }
    return count;
}

// Binary search on the length: a longer string never needs more strings.
long long shortestString(vector<long long> pos, int k) {
    sort(pos.begin(), pos.end());
    long long lo = 0, hi = pos.back() - pos.front();
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        int need = stringsNeeded(pos, mid);
        if (need <= k) {
            hi = mid;  // viz: yes
        } else {
            lo = mid + 1;  // viz: no
        }
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> pos(n);
        for (auto& x : pos) cin >> x;
        cout << shortestString(pos, k) << '\n';
    }
    return 0;
}
