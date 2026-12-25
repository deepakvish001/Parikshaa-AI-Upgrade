#include <bits/stdc++.h>
using namespace std;

// the state of every signal, one by one: plain arrays, no blocks
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string lights;
    cin >> n >> q >> lights;
    vector<int> colour(n + 2, 3), since(n + 2, 0);
    vector<long long> green(n + 2, 0), start(n + 2, 0);
    for (int i = 1; i <= n; i++) colour[i] = lights[i - 1] == 'R' ? 0 : lights[i - 1] == 'G' ? 1 : 2;
    auto settle = [&](int l, int r, int t) {
        for (int i = l; i <= r; i++) {
            if (colour[i] == 1) {
                green[i] += t - since[i];
                if (colour[i - 1] != 1) start[i] += t - since[i];
            }
            since[i] = t;
        }
    };
    while (q--) {
        int kind, t, l, r, k;
        cin >> kind >> t >> l >> r;
        if (kind == 1) {
            cin >> k;
            settle(l, min(n, r + 1), t);
            for (int i = l; i <= r; i++) colour[i] = (colour[i] + k) % 3;
        } else {
            settle(l, r, t);
            long long answer = green[l];
            for (int i = l + 1; i <= r; i++) answer += start[i];
            cout << answer << '\n';
        }
    }
}
