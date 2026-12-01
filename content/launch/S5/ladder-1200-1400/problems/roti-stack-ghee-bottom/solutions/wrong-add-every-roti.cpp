#include <bits/stdc++.h>
using namespace std;

// Correct but slow: pours the ghee on each of the bottom k rotis one by one.
// With millions of rotis on the plate and thousands of pours, that is about 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> st;
    string out;
    for (int i = 0; i < q; i++) {
        int op;
        cin >> op;
        if (op == 1) {
            long long x;
            int c;
            cin >> x >> c;
            while (c--) st.push_back(x);
        } else if (op == 2) {
            if (st.empty()) {
                out += "-1\n";
            } else {
                out += to_string(st.back());
                out += '\n';
                st.pop_back();
            }
        } else {
            long long k, v;
            cin >> k >> v;
            long long m = min<long long>(k, st.size());
            for (long long j = 0; j < m; j++) st[j] += v;
        }
    }
    cout << out;
    return 0;
}
