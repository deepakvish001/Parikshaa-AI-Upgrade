#include <bits/stdc++.h>
using namespace std;

// a[i] is the number of sacks on step i. Return {count, step, sacks}, or {0} if there is none.
vector<long long> winningMoves(int n, int k, const vector<long long>& a) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if ((i / k) % 2 == 1) total ^= a[i];  // viz: mix
    }
    long long found = 0, step = 0, sacks = 0;
    for (int i = k; i < n; i++) {
        long long c;
        if ((i / k) % 2 == 1) c = a[i] - (a[i] ^ total);
        else c = (a[i - k] ^ total) - a[i - k];
        if (c > 0 && c <= a[i]) {
            found++;  // viz: good
            if (found == 1) { step = i; sacks = c; }
        }
    }
    if (found == 0) return {0};
    return {found, step, sacks};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    for (long long x : winningMoves(n, k, a)) cout << x << ' ';
    cout << '\n';
    return 0;
}
