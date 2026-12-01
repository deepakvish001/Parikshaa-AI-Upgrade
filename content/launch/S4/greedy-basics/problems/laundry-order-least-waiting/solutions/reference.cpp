#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    // a goes first when t[a] / w[a] < t[b] / w[b], compared without division:
    // t[a] * w[b] < t[b] * w[a]. Equal ratios keep the smaller bag number first.
    sort(order.begin(), order.end(), [&](int a, int b) {
        long long x = t[a] * w[b], y = t[b] * w[a];
        if (x != y) return x < y;
        return a < b;
    });
    long long time = 0;    // the minute the machine finishes the current bag
    long long total = 0;   // student-minutes of waiting so far
    for (int k = 0; k < n; k++) {
        int j = order[k];
        time += t[j];
        total += w[j] * time;   // viz: wash
    }
    string out = to_string(total) + "\n";
    for (int k = 0; k < n; k++) {
        out += to_string(order[k] + 1);
        out += (k + 1 < n ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
