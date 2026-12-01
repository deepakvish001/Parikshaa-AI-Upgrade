#include <bits/stdc++.h>
using namespace std;

// Wrong: sorts the halwais by "their own cost", rent * a + c, and hires the first k.
// But the rent is paid once, for the latest arrival only, not once per halwai,
// so this key counts the rent k times and picks the wrong team.
long long leastCost(const vector<long long>& arrive, const vector<long long>& fee, int k, long long rent) {
    int n = arrive.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) {
        return rent * arrive[x] + fee[x] < rent * arrive[y] + fee[y];
    });
    long long latest = 0, total = 0;
    for (int j = 0; j < k; j++) {
        latest = max(latest, arrive[order[j]]);
        total += fee[order[j]];
    }
    return rent * latest + total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        long long rent;
        cin >> n >> k >> rent;
        vector<long long> arrive(n), fee(n);
        for (int i = 0; i < n; i++) cin >> arrive[i] >> fee[i];
        cout << leastCost(arrive, fee, k, rent) << '\n';
    }
    return 0;
}
