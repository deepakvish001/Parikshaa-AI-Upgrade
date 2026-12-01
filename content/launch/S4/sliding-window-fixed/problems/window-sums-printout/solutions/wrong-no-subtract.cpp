#include <bits/stdc++.h>
using namespace std;

// Mistake: adds the day that comes in but forgets to subtract the day that leaves. The "window"
// keeps growing, so each printed number is the total from day 1, not the total of k days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> d(n);
    for (auto& x : d) cin >> x;
    long long total = 0;
    for (int i = 0; i < k; i++) total += d[i];
    string out = to_string(total);
    for (int i = k; i < n; i++) {
        total += d[i];
        out += ' ';
        out += to_string(total);
    }
    cout << out << "\n";
    return 0;
}
