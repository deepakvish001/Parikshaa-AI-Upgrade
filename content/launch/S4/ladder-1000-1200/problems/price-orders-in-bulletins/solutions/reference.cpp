#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<long long> a(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    vector<int> ol(m + 1), orr(m + 1);
    vector<long long> od(m + 1);
    for (int j = 1; j <= m; j++) cin >> ol[j] >> orr[j] >> od[j];
    // Step 1: how many times is each order used? +1 at x, -1 at y + 1, then a running sum.
    vector<long long> use(m + 2, 0);
    for (int b = 0; b < k; b++) {
        int x, y;
        cin >> x >> y;
        use[x] += 1;
        use[y + 1] -= 1;  // viz: bulletin
    }
    // Step 2: order j adds d[j] * times to stalls l..r. Up to 10^15 in all: long long.
    vector<long long> add(n + 2, 0);
    long long times = 0;
    for (int j = 1; j <= m; j++) {
        times += use[j];
        add[ol[j]] += od[j] * times;
        add[orr[j] + 1] -= od[j] * times;  // viz: order
    }
    // Step 3: a running sum of add gives the total increase of each stall.
    string out;
    long long run = 0;
    for (int i = 1; i <= n; i++) {
        run += add[i];
        long long rate = a[i] + run;  // viz: stall
        out += to_string(rate);
        out += (i == n ? '\n' : ' ');
    }
    cout << out;
    return 0;
}
