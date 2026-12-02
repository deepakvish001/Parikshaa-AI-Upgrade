#include <bits/stdc++.h>
using namespace std;

// Mistake: writes m & (1 << i) == 1. In C++ == binds tighter than &, so this is
// m & ((1 << i) == 1), which is m & 1 for i = 0 and m & 0 = 0 for every other i.
// Only dish 0 can ever be picked.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> name(n);
    vector<int> price(n);
    for (int i = 0; i < n; i++) cin >> name[i] >> price[i];
    int q;
    cin >> q;
    for (int j = 0; j < q; j++) {
        int m;
        cin >> m;
        string line;
        int total = 0;
        for (int i = 0; i < n; i++) {
            if (m & (1 << i) == 1) {
                line += name[i] + " ";
                total += price[i];
            }
        }
        if (line.empty()) line = "none ";
        cout << line << total << "\n";
    }
    return 0;
}
