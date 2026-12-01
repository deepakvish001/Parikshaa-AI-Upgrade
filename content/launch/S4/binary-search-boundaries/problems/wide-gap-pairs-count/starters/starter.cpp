#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> a(n);   // joining days, non-decreasing
    for (auto &v : a) cin >> v;
    long long cnt = 0;
    // TODO: count the pairs i < j with a[j] - a[i] >= d
    cout << cnt << "\n";
    return 0;
}
