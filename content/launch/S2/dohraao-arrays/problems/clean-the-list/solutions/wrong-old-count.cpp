#include <bits/stdc++.h>
using namespace std;

// Wrong: the compaction is right, but it prints n, the old count, instead of w, the number kept.
int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int w = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] >= 0) {
            a[w] = a[i];
            w++;
        }
    }
    cout << n << '\n';
    for (int i = 0; i < w; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << '\n';
    return 0;
}
