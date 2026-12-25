#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<long long> Row;

// out[(i + j) % m] += a[i] * b[j]
void conv(const Row& a, const Row& b, Row& out) {
    int m = a.size();
    for (int i = 0; i < m; i++) {
        if (!a[i]) continue;
        for (int j = 0, at = i; j < m; j++) {
            out[at] += a[i] * b[j] % MOD;
            if (++at == m) at = 0;
        }
    }
}

Row flip(const Row& a) {
    Row r(a);
    reverse(r.begin() + 1, r.end());
    return r;
}

void reduce(Row& a) {
    for (auto& x : a) x %= MOD;
}

// buttons[i] = {kind, d}: kind 0 turns by d, kind 1 mirrors with d.
vector<long long> handCounts(int m, int s, long long n, const vector<pair<int, int>>& buttons) {
    Row turn(m, 0), mirror(m, 0), v(m, 0);
    for (auto& [kind, d] : buttons) (kind ? mirror : turn)[d]++;
    v[s] = 1;
    for (long long e = n; e > 0; e >>= 1) {
        if (e & 1) {
            Row next(m, 0);
            conv(v, turn, next);
            conv(flip(v), mirror, next);  // viz: apply
            reduce(next);
            v = next;
        }
        Row t(m, 0), f(m, 0);
        conv(turn, turn, t);
        conv(flip(mirror), mirror, t);
        conv(mirror, turn, f);
        conv(flip(turn), mirror, f);  // viz: double
        reduce(t);
        reduce(f);
        turn = t, mirror = f;
    }
    return v;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, s, b;
    long long n;
    cin >> m >> s >> n >> b;
    vector<pair<int, int>> buttons(b);
    for (auto& [kind, d] : buttons) cin >> kind >> d;
    for (long long x : handCounts(m, s, n, buttons)) cout << x << ' ';
    cout << '\n';
    return 0;
}
