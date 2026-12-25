#include <bits/stdc++.h>
using namespace std;

// stall i earns a[i] a crate, order j moves b[j] crates. Return {largest, smallest}.
pair<long long, long long> bestAndWorst(int n, int m, vector<long long> a, const vector<long long>& b) {
    sort(a.begin(), a.end());
    long long answers[2];
    for (int turn = 0; turn < 2; turn++) {
        long long sign = turn == 0 ? 1 : -1;
        vector<long long> orders;
        for (long long y : b) orders.push_back(sign * y);
        sort(orders.begin(), orders.end());
        long long total = 0;
        for (int j = 0; j < m; j++) {
            long long stall = orders[j] < 0 ? a[j] : a[n - m + j];
            int gain = (int)stall * (int)orders[j];
            total += gain;  // viz: give
        }
        answers[turn] = sign * total;
    }
    return {answers[0], answers[1]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& y : b) cin >> y;
    auto [largest, smallest] = bestAndWorst(n, m, a, b);
    cout << largest << ' ' << smallest << '\n';
    return 0;
}
