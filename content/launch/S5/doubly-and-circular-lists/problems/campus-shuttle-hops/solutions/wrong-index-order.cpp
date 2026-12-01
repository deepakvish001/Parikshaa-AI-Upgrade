#include <bits/stdc++.h>
using namespace std;

// Wrong: assumes the shuttle goes 1, 2, 3, ..., n, 1 in index order and never reads the
// next links. The circle is given by next[], and its order is usually different.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> code(n + 1), nxt(n + 1);
    for (int i = 1; i <= n; i++) cin >> code[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long a, s, t;
        cin >> a >> s >> t;
        long long moves = (s % n) * (t % n) % n;
        long long idx = (a - 1 + moves) % n + 1;
        out += to_string(code[idx]);
        out += '\n';
    }
    cout << out;
    return 0;
}
