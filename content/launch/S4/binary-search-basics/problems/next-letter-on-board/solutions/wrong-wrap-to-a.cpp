#include <bits/stdc++.h>
using namespace std;

// Mistake: wraps round to the letter 'a' instead of the first label on the racks. That is right
// only when the first rack happens to be labelled 'a'.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s, t;
    cin >> n >> q >> s >> t;
    string ans;
    for (char c : t) {
        int i = upper_bound(s.begin(), s.end(), c) - s.begin();
        ans += (i < n ? s[i] : 'a');
    }
    cout << ans << "\n";
    return 0;
}
