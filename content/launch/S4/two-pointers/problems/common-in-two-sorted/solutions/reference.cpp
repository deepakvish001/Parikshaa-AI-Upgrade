#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    // i walks sheet A, j walks sheet B. Both sheets are sorted, so the smaller of a[i] and b[j]
    // cannot appear on the other sheet any more: that pointer moves on.
    int i = 0, j = 0;
    vector<int> common;
    while (i < n && j < m) {
        if (a[i] < b[j]) {
            i++;  // viz: skip-a
        } else if (a[i] > b[j]) {
            j++;  // viz: skip-b
        } else {
            common.push_back(a[i]);  // viz: match
            i++;
            j++;
        }
    }
    string out = to_string(common.size());
    for (int x : common) {
        out += ' ';
        out += to_string(x);
    }
    out += '\n';
    cout << out;
    return 0;
}
