#include <bits/stdc++.h>
using namespace std;

static const int BASE = 32768;
static long long total_of[2 * BASE], seen_of[2 * BASE];
static int cover_of[2 * BASE];

static void pull(int x) {
    if (cover_of[x]) seen_of[x] = total_of[x];
    else if (x < BASE) seen_of[x] = seen_of[2 * x] + seen_of[2 * x + 1];
    else seen_of[x] = 0;
}

static void add_range(int low, int high, int step) {
    int a = low + BASE, b = high + BASE, left = a, right = b - 1;
    for (; a < b; a >>= 1, b >>= 1) {
        if (a & 1) { cover_of[a] += step; pull(a); a++; }
        if (b & 1) { --b; cover_of[b] += step; pull(b); }
    }
    for (left >>= 1; left; left >>= 1) pull(left);
    for (right >>= 1; right; right >>= 1) pull(right);
}
// boss[i] is the boss of tower i for i = 2..n. events holds {kind, v, x}.
vector<long long> alertedFlights(int n, const vector<int>& boss, const vector<long long>& flights, const vector<array<int, 3>>& events) {
    vector<int> sz(n + 1, 1), start(n + 1, 0), room(n + 1, 0), on(n + 1, 0);
    for (int i = n; i > 1; i--) sz[boss[i]] += sz[i];
    room[1] = 1;
    for (int i = 2; i <= n; i++) {
        int p = boss[i];
        start[i] = room[p];
        room[p] += sz[i];
        room[i] = start[i] + 1;
    }
    for (int i = 1; i <= n; i++) total_of[BASE + start[i]] = flights[i - 1];
    for (int x = BASE - 1; x > 0; x--) total_of[x] = total_of[2 * x] + total_of[2 * x + 1];
    vector<long long> answers;
    for (auto [kind, v, value] : events) {
        if (kind == 1) {
            on[v] ^= 1;
            add_range(start[v], start[v] + sz[v], on[v] ? 1 : -1);
        } else {
            int x = BASE + start[v];
            long long delta = value - total_of[x];
            for (int y = x; y; y >>= 1) total_of[y] += delta;
            for (int y = x; y; y >>= 1) pull(y);
        }
        long long sum = 0;
        for (int x = 1; x < 2 * BASE; x++)
            if (cover_of[x]) sum += (long long)cover_of[x] * total_of[x];
        answers.push_back(sum);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> boss(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> boss[i];
    vector<long long> flights(n);
    for (auto& x : flights) cin >> x;
    vector<array<int, 3>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1];
        if (e[0] == 2) cin >> e[2];
    }
    for (long long x : alertedFlights(n, boss, flights, events)) cout << x << '\n';
    return 0;
}
