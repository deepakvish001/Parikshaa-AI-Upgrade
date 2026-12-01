#include <bits/stdc++.h>
using namespace std;

// Correct 64-bit areas, but every query walks the fields again: a type 1 query adds up to n
// areas and a type 2 query looks at all n. With 10^5 queries that is up to 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> areas(n);
    for (int i = 0; i < n; i++) {
        long long w, h;
        cin >> w >> h;
        areas[i] = w * h;
    }
    string out;
    for (int qi = 0; qi < q; qi++) {
        int type;
        cin >> type;
        long long ans = 0;
        if (type == 1) {
            int l, r;
            cin >> l >> r;
            for (int i = l - 1; i < r; i++) ans += areas[i];
        } else {
            long long A;
            cin >> A;
            for (int i = 0; i < n; i++)
                if (areas[i] >= A) ans++;
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
