#include <bits/stdc++.h>
using namespace std;

// a has the n trays in order (index 0 is day 1). Return the number of stretches Gauri wins.
long long goodStretches(int n, const vector<int>& a) {
    vector<int> seen(1 << 20, 0);
    seen[0] = 1;
    int prefix = 0, run = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        prefix ^= a[i];
        run = a[i] == 1 ? run + 1 : 0;
        total += i + 1 - seen[prefix] - (run + 1) / 2;  // viz: day
        seen[prefix]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << goodStretches(n, a) << '\n';
    return 0;
}
