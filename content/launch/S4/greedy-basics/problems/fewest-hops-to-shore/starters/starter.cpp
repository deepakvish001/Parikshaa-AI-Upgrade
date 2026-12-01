#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // a[i]: the longest jump from stone i (0-based)
    for (auto& x : a) cin >> x;
    long long jumps = 0;
    // TODO: the fewest jumps from the first stone to the last one, or -1
    cout << jumps << '\n';
    return 0;
}
