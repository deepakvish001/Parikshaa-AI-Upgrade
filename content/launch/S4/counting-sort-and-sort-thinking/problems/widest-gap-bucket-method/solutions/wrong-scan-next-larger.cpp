#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every value it scans the whole list for the next larger value.
// That is n * n steps, 4 * 10^10 for 2 * 10^5 seeds.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long best = 0;
    for (int i = 0; i < n; i++) {
        long long next = LLONG_MAX;
        for (int j = 0; j < n; j++) {
            if (a[j] > a[i] && a[j] < next) next = a[j];
        }
        if (next != LLONG_MAX && next - a[i] > best) best = next - a[i];
    }
    cout << best << '\n';
    return 0;
}
