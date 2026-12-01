#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int best = 0;   // TODO: the smallest a[i] ^ a[j] over all pairs i < j
    cout << best << '\n';
    return 0;
}
