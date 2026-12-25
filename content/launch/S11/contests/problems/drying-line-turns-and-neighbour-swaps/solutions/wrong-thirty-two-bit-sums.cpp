#include <bits/stdc++.h>
using namespace std;

struct Node {
    int l, r;
    unsigned pri;
    long long first, step, run, size, total;
    bool flag;
};
static Node T[40005];
static int used = 0;
static mt19937 dice(12345);

static int make(long long a, long long d, long long c) {
    T[++used] = {0, 0, (unsigned)dice(), a, d, c, c, c * a + d / 2 * c * (c - 1), false};
    return used;
}
static void flip(int t) {
    if (!t) return;
    Node& x = T[t];
    x.flag = !x.flag;
    swap(x.l, x.r);
    x.first += x.step * (x.run - 1);
    x.step = -x.step;
}
static void push(int t) {
    if (T[t].flag) {
        flip(T[t].l);
        flip(T[t].r);
        T[t].flag = false;
    }
}
static void pull(int t) {
    Node& x = T[t];
    x.size = T[x.l].size + T[x.r].size + x.run;
    x.total = T[x.l].total + T[x.r].total + x.run * x.first + x.step / 2 * x.run * (x.run - 1);
}
static int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (T[a].pri < T[b].pri) {
        push(a);
        T[a].r = join(T[a].r, b);
        pull(a);
        return a;
    }
    push(b);
    T[b].l = join(a, T[b].l);
    pull(b);
    return b;
}
static pair<int, int> cut(int t, long long k) {
    if (!t) return {0, 0};
    push(t);
    long long before = T[T[t].l].size;
    if (k <= before) {
        auto [x, y] = cut(T[t].l, k);
        T[t].l = y;
        pull(t);
        return {x, t};
    }
    if (k >= before + T[t].run) {
        auto [x, y] = cut(T[t].r, k - before - T[t].run);
        T[t].r = x;
        pull(t);
        return {t, y};
    }
    long long at = k - before;
    int tail = make(T[t].first + T[t].step * at, T[t].step, T[t].run - at);
    T[t].run = at;
    int rest = T[t].r;
    T[t].r = 0;
    pull(t);
    return {t, join(tail, rest)};
}
vector<long long> sunnySums(int n, const vector<array<int, 3>>& actions) {
    int root[2] = {make(1, 2, (n + 1) / 2), n > 1 ? make(2, 2, n / 2) : 0};
    vector<long long> answers;
    for (auto [kind, l, r] : actions) {
        long long lo[2] = {l / 2, (l - 1) / 2}, hi[2] = {(r + 1) / 2, r / 2};
        int head[2], mid[2], tail[2];
        for (int side = 0; side < 2; side++) {
            auto [a, rest] = cut(root[side], lo[side]);
            auto [b, c] = cut(rest, hi[side] - lo[side]);
            head[side] = a;
            mid[side] = b;
            tail[side] = c;
        }
        if (kind == 1) {
            flip(mid[0]);
            flip(mid[1]);
            if ((r - l + 1) % 2 == 0) swap(mid[0], mid[1]);
        } else if (kind == 2) {
            swap(mid[0], mid[1]);
        } else {
            answers.push_back((int)T[mid[l % 2 ? 0 : 1]].total);
        }
        for (int side = 0; side < 2; side++) root[side] = join(head[side], join(mid[side], tail[side]));  // viz: join
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> actions(q);
    for (auto& a : actions) cin >> a[0] >> a[1] >> a[2];
    for (long long v : sunnySums(n, actions)) cout << v << '\n';
    return 0;
}
