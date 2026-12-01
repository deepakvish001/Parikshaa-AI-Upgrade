#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);   // a[0..n-1]: tile 1 is a[0]
    for (auto &x : a) cin >> x;
    int best = 0;   // TODO: the fewest repaints that make some window of k tiles one colour
    cout << best << '\n';
    return 0;
}
