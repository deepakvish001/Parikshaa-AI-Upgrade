#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n;
    set<int> sa, sb;
    for (int i = 0; i < n; i++) { int x; cin >> x; sa.insert(x); }
    cin >> m;
    for (int i = 0; i < m; i++) { int x; cin >> x; sb.insert(x); }
    // BUG: a set keeps each roll number once, so only "who appears" is compared, not "how often".
    set<int> all = sa;
    all.insert(sb.begin(), sb.end());
    for (int x : all) {
        if (sa.count(x) != sb.count(x)) {
            cout << "NO " << x << "\n";
            return 0;
        }
    }
    cout << "YES\n";
    return 0;
}
