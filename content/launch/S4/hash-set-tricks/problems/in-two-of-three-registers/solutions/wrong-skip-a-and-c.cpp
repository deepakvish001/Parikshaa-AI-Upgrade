#include <bits/stdc++.h>
using namespace std;

// Wrong: takes "A and B" and "B and C" but forgets the third pair, "A and C". An id that is in
// registers 1 and 3 but not in register 2 is lost.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<set<int>> s(3);
    for (int r = 0; r < 3; r++) {
        int k;
        cin >> k;
        for (int i = 0; i < k; i++) {
            int v;
            cin >> v;
            s[r].insert(v);
        }
    }
    set<int> ans;
    for (int x : s[1])
        if (s[0].count(x) || s[2].count(x)) ans.insert(x);
    cout << ans.size() << '\n';
    bool first = true;
    for (int x : ans) {
        cout << (first ? "" : " ") << x;
        first = false;
    }
    if (!ans.empty()) cout << '\n';
    return 0;
}
