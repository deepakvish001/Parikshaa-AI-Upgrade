#include <bits/stdc++.h>
using namespace std;

// Bug (speed): correct, but every range question adds jars l..r again. 5 * 10^4 questions
// over almost all of 2 * 10^5 jars are about 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    string out;
    for (int j = 0; j < q; j++) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int p;
            cin >> p;
            out += to_string(a[p]);
        } else {
            int l, r;
            cin >> l >> r;
            long long total = 0;
            for (int i = l; i <= r; i++) total += a[i];
            out += to_string(total);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
