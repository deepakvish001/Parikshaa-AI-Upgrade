#include <bits/stdc++.h>
using namespace std;

long long canalCost(const vector<int>& a, const vector<int>& u, const vector<int>& d) {
    multiset<int> low, high;
    long long total = 0;
    int n = a.size();
    for (int i = 0; i < n; i++) {
        low.insert(a[i]);
        high.insert(a[i]);
        int big = *low.rbegin(), small = *high.begin();
        if (big > small) {
            total += big - small;  // viz: cross
            low.erase(prev(low.end()));
            high.erase(high.begin());
            low.insert(small);
            high.insert(big);
        }
        if (i + 1 == n) break;  // viz: keep
        while ((int)low.size() > d[i]) {
            low.erase(low.begin());
        }
        while ((int)high.size() > u[i]) {
            high.erase(prev(high.end()));
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), u(n - 1), d(n - 1);
    for (int& v : a) cin >> v;
    for (int& v : u) cin >> v;
    for (int& v : d) cin >> v;
    cout << canalCost(a, u, d) << '\n';
    return 0;
}
