#include <bits/stdc++.h>
using namespace std;

const int NEVER = 1000000000;
vector<int> up, top, depth;  // of a cave: where it was dug from, the head of its chain, its depth in the chain
vector<int> first, length;  // of a head: its tree has the nodes first + 1, first + 2, ...; the caves of its chain
vector<int> winner, alarm_;  // of a tree node: the hottest cave, and the minute at which something below can turn
vector<long long> start, speed;  // the heat of a cave at minute t is start + speed * t
long long now;

long long heat(int x) {
    return start[x] + speed[x] * now;
}

// The match at node i between the winners of its two halves.
void play(int o, int i) {
    int j = o + 2 * i, x = winner[j], y = winner[j + 1];
    long long lead = heat(x) - heat(y);
    if (lead < 0 || (lead == 0 && speed[y] > speed[x])) {
        swap(x, y);
        lead = -lead;
    }
    long long soon = min(alarm_[j], alarm_[j + 1]);
    if (speed[y] > speed[x]) soon = min(soon, now + lead / (speed[y] - speed[x]) + 1);  // the first minute at which y is hotter
    winner[o + i] = x;
    alarm_[o + i] = (int)soon;
}

void repair(int o, int i) {
    if (alarm_[o + i] > now) return;
    repair(o, 2 * i);
    repair(o, 2 * i + 1);
    play(o, i);
}

// The largest heat at the depths i..j of the chain of h.
long long hottest(int h, int i, int j) {
    int o = first[h];
    long long best = LLONG_MIN;
    for (i += length[h], j += length[h] + 1; i < j; i >>= 1, j >>= 1) {
        if (i & 1) {
            repair(o, i);
            best = max(best, heat(winner[o + i++]));
        }
        if (j & 1) {
            repair(o, --j);
            best = max(best, heat(winner[o + j]));
        }
    }
    return best;
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, v, r} or {2, u, v}, at minute i + 1.
// Return the answers in order.
vector<long long> hottestOnRoute(int n, const vector<int>& p, const vector<array<int, 3>>& ops) {
    up = p;
    vector<int> under(n + 1, 1), heavy(n + 1, 0);
    top.assign(n + 1, 0);
    depth.assign(n + 1, 0);
    first.assign(n + 1, 0);
    length.assign(n + 1, 0);
    winner.assign(2 * n + 2, 0);
    alarm_.assign(2 * n + 2, NEVER);
    start.assign(n + 1, 0);
    speed.assign(n + 1, 0);
    now = 0;
    for (int v = n; v > 1; v--) under[p[v]] += under[v];
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    int o = 0;
    for (int h = 1; h <= n; h++) {
        if (top[h] != 0) continue;
        int s = 0;
        for (int v = h; v != 0; v = heavy[v]) {
            top[v] = h;
            depth[v] = s++;
        }
        for (int v = h; v != 0; v = heavy[v]) winner[o + s + depth[v]] = v;
        for (int i = s - 1; i > 0; i--) winner[o + i] = winner[o + 2 * i];
        first[h] = o;
        length[h] = s;
        o += 2 * s;
    }
    vector<long long> answers;
    for (const auto& op : ops) {
        now++;
        int u = op[1], v = op[2];
        if (op[0] == 1) {
            start[u] += (speed[u] - v) * now;
            speed[u] = v;  // viz: change
            int h = top[u];
            for (int i = (length[h] + depth[u]) >> 1; i > 0; i >>= 1) play(first[h], i);
        } else {
            long long best = LLONG_MIN;
            while (top[u] != top[v]) {
                if (top[u] < top[v]) swap(u, v);
                best = max(best, hottest(top[u], 0, depth[u]));
                u = up[top[u]];
            }
            best = max(best, hottest(top[u], min(depth[u], depth[v]), max(depth[u], depth[v])));
            answers.push_back(best);  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i];
    vector<array<int, 3>> ops(q);
    for (auto& op : ops) cin >> op[0] >> op[1] >> op[2];
    for (long long x : hottestOnRoute(n, p, ops)) cout << x << '\n';
    return 0;
}
