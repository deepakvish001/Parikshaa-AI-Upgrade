#include <bits/stdc++.h>
using namespace std;

// Bug: sort and take a[n - 2] as the second best. When 2 players share the top score,
// a[n - 2] is the top score again: on sample 1 it prints 75 2 instead of 60 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    if (n < 2) {
        cout << "NONE\n";
        return 0;
    }
    sort(a.begin(), a.end());
    long long v = a[n - 2];
    cout << v << ' ' << count(a.begin(), a.end(), v) << '\n';
    return 0;
}
