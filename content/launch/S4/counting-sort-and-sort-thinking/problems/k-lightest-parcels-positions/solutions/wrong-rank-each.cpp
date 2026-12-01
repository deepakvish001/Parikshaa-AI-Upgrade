#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every parcel it counts the parcels that come before it in the
// (weight, position) order, and keeps it when that count is below k. That is n * n steps,
// 10^10 for 10^5 parcels.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> w(n);
    for (auto &x : w) cin >> x;
    string out;
    for (int i = 0; i < n; i++) {
        int before = 0;
        for (int j = 0; j < n; j++) {
            if (w[j] < w[i] || (w[j] == w[i] && j < i)) before++;
        }
        if (before < k) {
            if (!out.empty()) out += ' ';
            out += to_string(i + 1);
        }
    }
    cout << out << '\n';
    return 0;
}
