#include <bits/stdc++.h>
using namespace std;

// Stalls are indexed from 0 in order of arrival. Return the n smallest totals.
vector<long long> rowCosts(const vector<int>& w, const vector<int>& a, const vector<int>& b) {
    int n = w.size();
    vector<double> keys(n);
    for (int i = 0; i < n; i++) keys[i] = double(a[i] - b[i]) / w[i];
    vector<double> sorted_keys = keys;
    sort(sorted_keys.begin(), sorted_keys.end(), greater<double>());
    sorted_keys.erase(unique(sorted_keys.begin(), sorted_keys.end()), sorted_keys.end());
    int size = sorted_keys.size();
    vector<long long> wide(size + 1, 0), left(size + 1, 0), right(size + 1, 0), result;
    long long all_w = 0, all_a = 0, cost = 0;
    for (int i = 0; i < n; i++) {
        long long x = w[i], y = a[i], z = b[i];
        int at = lower_bound(sorted_keys.begin(), sorted_keys.end(), keys[i], greater<double>()) - sorted_keys.begin() + 1;
        long long ahead_w = 0, ahead_a = 0, ahead_b = 0;
        for (int k = at; k > 0; k -= k & -k) {
            ahead_w += wide[k];
            ahead_a += left[k];
            ahead_b += right[k];
        }
        cost += y * ahead_w + x * ahead_b + z * (all_w - ahead_w) + x * (all_a - ahead_a);  // viz: add
        result.push_back(cost);
        for (int k = at; k <= size; k += k & -k) {
            wide[k] += x;
            left[k] += y;
            right[k] += z;
        }
        all_w += x;
        all_a += y;  // viz: keep
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n), a(n), b(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> a[i] >> b[i];
    for (long long x : rowCosts(w, a, b)) cout << x << '\n';
    return 0;
}
