#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long best = 0;
    // TODO: the best total of a block of songs, with at most 1 song dropped from inside it
    cout << best << '\n';
    return 0;
}
