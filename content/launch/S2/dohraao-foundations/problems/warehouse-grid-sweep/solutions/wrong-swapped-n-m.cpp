#include <bits/stdc++.h>
using namespace std;

// Wrong: reads the first line as "columns rows" instead of "rows columns".
// On a square grid nothing changes, but on any other grid the rows are cut at the wrong place.
long long rowTotal[200005], colTotal[200005];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> m >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            long long x;
            cin >> x;
            rowTotal[i] += x;
            colTotal[j] += x;
        }
    }
    int q;
    cin >> q;
    while (q--) {
        string kind;
        int idx;
        cin >> kind >> idx;
        cout << (kind == "R" ? rowTotal[idx] : colTotal[idx]) << '\n';
    }
    return 0;
}
