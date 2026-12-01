#include <bits/stdc++.h>
using namespace std;

// Mistake: ignores k and sorts the whole pile, as if the bell never rang. The sheets after
// position k + 1 have not been touched yet, so they must stay where they are.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    sort(a.begin(), a.end());
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
