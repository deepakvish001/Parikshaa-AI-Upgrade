#include <bits/stdc++.h>
using namespace std;

// Return the number of stretches with smallest lo and largest hi.
long long countStretches(const vector<int>& a, int lo, int hi) {
    int bad = -1, atLo = -1, atHi = -1;
    long long total = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] < lo || a[i] > hi) bad = i;
        if (a[i] == lo) atLo = i;
        else if (a[i] == hi) atHi = i;
        int ways = std::max(0, std::min(atLo, atHi) - bad);
        total += ways;  // viz: end
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << countStretches(a, lo, hi) << '\n';
    return 0;
}
