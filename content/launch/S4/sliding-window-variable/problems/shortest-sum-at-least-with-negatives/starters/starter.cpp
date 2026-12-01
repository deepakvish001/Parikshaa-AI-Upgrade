#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);   // a[0..n-1], the result of each day
    for (auto &x : a) cin >> x;
    int best = -1;
    // TODO: find the length of the shortest block of days whose total is at least k
    cout << best << '\n';
    return 0;
}
