#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Walk from the last index n - 1 down to 0.
    for (int i = n - 1; i >= 0; i--) cout << a[i] << (i > 0 ? ' ' : '\n');
    return 0;
}
