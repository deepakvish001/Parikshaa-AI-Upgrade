#include <bits/stdc++.h>
using namespace std;

// Mistake: O(n * m). For every lap on sheet A it scans the whole of sheet B for an unused equal
// number. Correct, but when nothing matches it reads all of B every time: 10^10 checks for
// n = m = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    vector<char> used(m, 0);
    vector<int> common;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (!used[j] && b[j] == a[i]) {
                used[j] = 1;
                common.push_back(a[i]);
                break;
            }
        }
    }
    cout << common.size();
    for (int x : common) cout << ' ' << x;
    cout << '\n';
    return 0;
}
