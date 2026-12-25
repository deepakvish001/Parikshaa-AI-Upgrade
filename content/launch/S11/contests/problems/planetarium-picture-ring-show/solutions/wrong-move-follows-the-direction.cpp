#include <bits/stdc++.h>
using namespace std;

// ops[j] = {t, a, b}. Return the answers of the questions.
vector<int> runShow(int n, const vector<array<int, 3>>& ops) {
    vector<int> pic(n), at(n + 1), out;
    for (int i = 0; i < n; i++) { pic[i] = i + 1; at[i + 1] = i; }
    long long d = 1, off = 0;
    auto idx = [&](int p) { return (int)(((d * (p - 1 - off)) % n + n) % n); };
    for (auto& [t, a, b] : ops) {
        if (t == 1) off = ((off + d * a) % n + n) % n;  // viz: move
        else if (t == 2) { d = -d; off = (n - 1 - off + n) % n; }  // viz: mirror
        else if (t == 3) {
            int i = idx(a), j = idx(b);
            swap(pic[i], pic[j]);
            at[pic[i]] = i; at[pic[j]] = j;  // viz: swap
        } else if (t == 4) out.push_back(pic[idx(a)]);  // viz: place
        else out.push_back((int)(((d * at[a] + off) % n + n) % n) + 1);  // viz: find
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> ops(q);
    for (auto& o : ops) cin >> o[0] >> o[1] >> o[2];
    for (int x : runShow(n, ops)) cout << x << '\n';
    return 0;
}
