#include <bits/stdc++.h>
using namespace std;

// Bug: no container for the second count. For every id of a, walk all of b: O(n^2), about
// 4.9 · 10^9 compares when n = 70000 and no id of a is in b.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    long long same = 0, found = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] == b[i]) same++;
        for (int j = 0; j < n; j++) {
            if (a[i] == b[j]) {
                found++;
                break;
            }
        }
    }
    cout << same << ' ' << found << '\n';
    return 0;
}
