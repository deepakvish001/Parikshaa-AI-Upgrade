#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // cnt[x] = how many earlier students wear number x.
    unordered_map<long long, int> cnt;
    cnt.reserve(2 * n + 1);
    long long pairs = 0;  // up to n * (n - 1) / 2, about 2 * 10^10: needs 64 bits
    for (int j = 0; j < n; j++) {
        long long x = a[j];
        auto it = cnt.find(x);
        if (it == cnt.end()) {
            cnt[x] = 1;  // viz: new
        } else {
            // Count first: student j clashes with each earlier student, then add.
            pairs += it->second;
            it->second += 1;  // viz: repeat
        }
    }
    cout << pairs << "\n";
    return 0;
}
