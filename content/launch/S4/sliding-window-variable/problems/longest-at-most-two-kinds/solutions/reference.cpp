#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (auto& x : t) cin >> x;
    // The window is trees l..r (0-based). cnt maps each fruit type in the window to how many
    // trees of that type it holds; a type is erased when its count drops to 0, so cnt.size()
    // is the number of different types in the window.
    unordered_map<int, int> cnt;
    cnt.reserve(8);
    int best = 0, l = 0;
    for (int r = 0; r < n; r++) {
        cnt[t[r]]++;  // grow: tree r joins on the right
        while (cnt.size() > 2) {  // 3 types: the leftmost tree leaves
            int x = t[l];
            if (--cnt[x] == 0) cnt.erase(x);
            l++;  // viz: shrink
        }
        if (r - l + 1 > best) {
            best = r - l + 1;  // viz: better
        }
    }
    cout << best << "\n";
    return 0;
}
