#include <bits/stdc++.h>
using namespace std;

// Return the number of fair stretches.
long long quotaStretches(int n, int p, int q, int r, const string& queue) {
    vector<long long> keys(n + 1, 0);
    long long x = 0, y = 0;
    for (int i = 0; i < n; i++) {
        if (queue[i] == 'S') { x += q; y += r; }
        else if (queue[i] == 'A') x -= p;
        else y -= p;
        keys[i + 1] = x * 40000000LL + y;  // viz: match
    }
    sort(keys.begin(), keys.end());
    long long fair = 0, run = 0;
    for (int i = 1; i <= n; i++) {
        run = keys[i] == keys[i - 1] ? run + 1 : 0;
        fair += run;
    }
    return fair;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p, q, r;
    string queue;
    cin >> n >> p >> q >> r >> queue;
    cout << quotaStretches(n, p, q, r, queue) << '\n';
    return 0;
}
