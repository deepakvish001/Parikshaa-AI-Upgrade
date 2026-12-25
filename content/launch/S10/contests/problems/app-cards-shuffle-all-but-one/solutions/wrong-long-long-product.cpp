#include <bits/stdc++.h>
using namespace std;

// t % m == r, or only t == r when m == 0; r == -1 means no night up to T.
struct State {
    long long r, m;
};

State merge_states(State a, State b, long long T) {
    State none{-1, 0};
    if (a.r < 0 || b.r < 0) return none;
    if (a.m == 0) return (b.m == 0 ? a.r == b.r : a.r % b.m == b.r) ? a : none;
    if (b.m == 0) return b.r % a.m == a.r ? b : none;
    long long g = __gcd(a.m, b.m);
    if ((b.r - a.r) % g != 0) return none;
    long long step = b.m / g;
    long long u = a.m / g % step, v = step, x0 = 1, x1 = 0;
    while (v) {
        long long q = u / v;
        long long t = u - q * v;
        u = v;
        v = t;
        t = x0 - q * x1;
        x0 = x1;
        x1 = t;
    }
    __int128 k = (__int128)((b.r - a.r) / g % step) * (x0 % step) % step;
    if (k < 0) k += step;
    __int128 x = a.r + k * a.m;
    if (x > T) return none;
    __int128 period = (__int128)a.m * step;
    return State{(long long)x, (long long)((unsigned long long)a.m * (unsigned long long)step)};
}
long long firstNight(int n, int k, long long T, const vector<int>& p, const vector<int>& start, const vector<int>& want) {
    vector<int> cycle(n, -1), place(n, 0), length;
    for (int i = 0; i < n; i++) {
        if (cycle[i] >= 0) continue;
        int c = 0;
        for (int x = i; cycle[x] < 0; x = p[x] - 1) {
            cycle[x] = length.size();
            place[x] = c++;
        }
        length.push_back(c);
    }
    vector<State> cards(k, State{-1, 0}), suffix(k + 1, State{0, 1});
    for (int j = 0; j < k; j++) {
        int s = start[j] - 1, w = want[j] - 1;
        if (cycle[s] != cycle[w]) continue;
        int len = length[cycle[s]];
        long long r = (place[w] - place[s] + len) % len;  // viz: card
        if (r <= T) cards[j] = State{r, len <= T ? len : 0};
    }
    for (int j = k - 1; j >= 0; j--) suffix[j] = merge_states(cards[j], suffix[j + 1], T);
    State before{0, 1};
    long long best = -1;
    for (int j = 0; j < k; j++) {
        State rest = merge_states(before, suffix[j + 1], T);  // viz: skip
        if (rest.r >= 0 && (best < 0 || rest.r < best)) best = rest.r;
        before = merge_states(before, cards[j], T);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long T;
    cin >> n >> k >> T;
    vector<int> p(n), start(k), want(k);
    for (auto& x : p) cin >> x;
    for (int j = 0; j < k; j++) cin >> start[j] >> want[j];
    cout << firstNight(n, k, T, p, start, want) << '\n';
    return 0;
}
