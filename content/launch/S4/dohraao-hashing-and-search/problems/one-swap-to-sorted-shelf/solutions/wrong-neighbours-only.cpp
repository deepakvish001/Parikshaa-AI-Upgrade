#include <bits/stdc++.h>
using namespace std;

// Mistake: thinks 1 swap can only fix 1 drop between neighbours, so it only tries swapping
// the 2 tins of the first drop. A swap of 2 far-apart tins is never found.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    int d = -1;
    for (int i = 0; i + 1 < n; i++) {
        if (p[i] > p[i + 1]) { d = i; break; }
    }
    if (d == -1) { cout << "0 0\n"; return 0; }
    swap(p[d], p[d + 1]);
    bool ok = true;
    for (int i = 0; i + 1 < n; i++) if (p[i] > p[i + 1]) ok = false;
    if (ok) cout << d + 1 << " " << d + 2 << "\n";
    else cout << "-1\n";
    return 0;
}
