#include <bits/stdc++.h>
using namespace std;

// h holds n heights. Return the number of bricks.
long long minBricks(int n, long long up, long long down, const vector<long long>& h) {
    vector<long long> b = h;
    for (int i = 1; i < n; i++) b[i] = max(b[i], b[i - 1] - down);  // viz: fwd
    for (int i = n - 2; i >= 0; i--) b[i] = max(b[i], b[i + 1] - up);  // viz: bwd
    long long total = 0;
    for (int i = 0; i < n; i++) total += b[i] - h[i];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long up, down;
    cin >> n >> up >> down;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    cout << minBricks(n, up, down, h) << '\n';
    return 0;
}
