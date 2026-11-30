#include <bits/stdc++.h>
using namespace std;

// Bug: accumulate(a.begin(), a.end(), 0). The 3rd argument 0 is an int, so the whole sum is
// done in int and overflows once it passes 2147483647. In the second sample the true total
// 5500000000 wraps around to 1205032704.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    long long total = accumulate(a.begin(), a.end(), 0);
    auto it = max_element(a.begin(), a.end());
    cout << total << '\n' << *it << ' ' << (it - a.begin()) + 1 << '\n';
    return 0;
}
