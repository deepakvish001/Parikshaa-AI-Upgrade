#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    // Merge the 2 sorted lists with 2 pointers. The merged order is sorted, so equal values come
    // next to each other: a value is new exactly when it differs from the last value counted.
    int i = 0, j = 0;
    long long count = 0, last = 0;  // last is only read when count > 0
    while (i < n || j < m) {
        long long x;
        if (j == m || (i < n && a[i] <= b[j])) {
            x = a[i];
            i++;
        } else {
            x = b[j];
            j++;
        }
        if (count > 0 && x == last) {
            continue;  // viz: same
        }
        count++;
        last = x;  // viz: new
    }
    cout << count << "\n";
    return 0;
}
