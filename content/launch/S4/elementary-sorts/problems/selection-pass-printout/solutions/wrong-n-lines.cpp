#include <bits/stdc++.h>
using namespace std;

// Bug: runs the pass loop for i = 0 .. n - 1, so it prints n lines. The last pass has only 1 jar left,
// changes nothing, and prints a line that should not be there.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    for (int i = 0; i < n; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[m]) m = j;
        swap(a[i], a[m]);
        for (int k = 0; k < n; k++) cout << a[k] << (k + 1 < n ? ' ' : '\n');
    }
    return 0;
}
