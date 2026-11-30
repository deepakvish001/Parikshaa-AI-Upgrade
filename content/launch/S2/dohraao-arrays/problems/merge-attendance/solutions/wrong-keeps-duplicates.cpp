#include <bits/stdc++.h>
using namespace std;

// Wrong: takes a[i] when a[i] <= b[j], so a roll number that is in both lists is taken from a first and
// then again from b, and it is printed twice.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    vector<int> merged;
    int i = 0, j = 0;
    while (i < n && j < m) {
        if (a[i] <= b[j]) merged.push_back(a[i++]);
        else merged.push_back(b[j++]);
    }
    while (i < n) merged.push_back(a[i++]);
    while (j < m) merged.push_back(b[j++]);
    for (int k = 0; k < (int)merged.size(); k++) {
        if (k > 0) cout << ' ';
        cout << merged[k];
    }
    cout << '\n';
    return 0;
}
