#include <bits/stdc++.h>
using namespace std;

// The four vectors are indexed from 0. Return the smallest total cost.
long long dieselBill(int n, const vector<long long>& need, const vector<long long>& price, const vector<long long>& fee, const vector<long long>& keep) {
    vector<long long> total(n), slope(4 * n, 0), base(4 * n, 0);
    vector<char> used(4 * n, 0);
    long long litres = 0;
    for (int i = 0; i < n; i++) total[i] = litres += need[i];
    long long dp = 0, kept = 0, weighted = 0, before = 0;
    for (int i = 0; i < n; i++) {
        long long m = price[i] - kept;
        long long c = dp + fee[i] - m * before - weighted;
        int node = 1, lo = 0, hi = n - 1;
        while (true) {
            if (!used[node]) {
                used[node] = 1;
                slope[node] = m;
                base[node] = c;  // viz: line
                break;
            }
            int mid = (lo + hi) / 2;
            if (m * total[mid] + c < slope[node] * total[mid] + base[node]) {
                swap(m, slope[node]);
                swap(c, base[node]);
            }
            if (lo == hi) break;
            if (m * total[lo] + c < slope[node] * total[lo] + base[node]) {
                node = 2 * node;
                hi = mid;
            } else {
                node = 2 * node + 1;
                lo = mid + 1;
            }
        }
        weighted += need[i] * kept;
        before = total[i];
        node = 1, lo = 0, hi = n - 1;
        long long best = LLONG_MAX;
        while (used[node]) {
            best = min(best, slope[node] * before + base[node]);
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (i <= mid) {
                node = 2 * node;
                hi = mid;
            } else {
                node = 2 * node + 1;
                lo = mid + 1;
            }
        }
        long long cost = best + weighted;
        dp = need[i] == 0 ? min(dp, cost) : cost;  // viz: day
        kept += keep[i];
    }
    return (int)dp;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> need(n), price(n), fee(n), keep(n);
    for (int i = 0; i < n; i++) cin >> need[i] >> price[i] >> fee[i] >> keep[i];
    cout << dieselBill(n, need, price, fee, keep) << '\n';
    return 0;
}
