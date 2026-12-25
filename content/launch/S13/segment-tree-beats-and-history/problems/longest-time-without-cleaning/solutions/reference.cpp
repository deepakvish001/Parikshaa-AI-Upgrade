#include <bits/stdc++.h>
using namespace std;

static vector<long long> grow;
static vector<long long> fix;
static vector<long long> wake;
static vector<long long> last;
static vector<long long> small;
static vector<long long> second;
static vector<long long> above;
static vector<int> many;
static vector<int> live;

/* The sum of a block with one common last cleaning, and the minute when it stops being a straight line. */
static void refresh(int x) {
    if (live[x] == 1) {
        grow[x] = many[x];
        fix[x] = above[x] - many[x] * last[x];
        wake[x] = last[x] + second[x];
    } else {
        grow[x] = 0;
        fix[x] = above[x] + (many[x] > 0 ? many[x] * small[x] : 0);
        wake[x] = last[x] + small[x];
    }
}

static void pull(int x) {
    int a = 2 * x, b = 2 * x + 1;
    if (last[a] < 0 || last[a] != last[b]) {
        last[x] = -1;
        grow[x] = grow[a] + grow[b];
        fix[x] = fix[a] + fix[b];
        wake[x] = wake[a] < wake[b] ? wake[a] : wake[b];
        return;
    }
    long long p = live[a] == 1 ? -1 : small[a], q = live[b] == 1 ? -1 : small[b];
    if (p > q) {
        a = 2 * x + 1;
        b = 2 * x;
        long long keep = p;
        p = q;
        q = keep;
    }
    last[x] = last[a];
    small[x] = small[a];
    live[x] = live[a];
    many[x] = many[a];
    above[x] = above[a] + above[b];
    if (p == q) {
        many[x] += many[b];
        q = second[b];
    } else if (many[b] > 0) {
        above[x] += many[b] * q;
    }
    second[x] = second[a] < q ? second[a] : q;
    refresh(x);
}

static void push(int x) {
    if (last[x] < 0) return;
    int a = 2 * x, b = 2 * x + 1;
    long long p = live[a] == 1 ? -1 : small[a], q = live[b] == 1 ? -1 : small[b];
    if (p <= q) {
        small[a] = small[x];
        live[a] = live[x];
    }
    if (q <= p) {
        small[b] = small[x];
        live[b] = live[x];
    }
    last[a] = last[x];
    last[b] = last[x];
    refresh(a);
    refresh(b);
}

static void advance(int x, int now) {
    if (last[x] >= 0 && last[x] + second[x] > now) {
        live[x] = 1;
        refresh(x);
        return;
    }
    push(x);
    if (wake[2 * x] <= now) advance(2 * x, now);
    if (wake[2 * x + 1] <= now) advance(2 * x + 1, now);
    pull(x);
}

static void clean(int x, int lo, int hi, int l, int r, int now) {
    if (l <= lo && hi <= r && last[x] >= 0) {
        if (live[x] == 1) {
            live[x] = 0;
            small[x] = now - last[x];
        }
        last[x] = now;
        refresh(x);
        return;
    }
    push(x);
    int mid = (lo + hi) >> 1;
    if (l <= mid) clean(2 * x, lo, mid, l, r, now);
    if (r > mid) clean(2 * x + 1, mid + 1, hi, l, r, now);
    pull(x);
}

static long long ask(int x, int lo, int hi, int l, int r, int now) {
    if (l <= lo && hi <= r) return grow[x] * now + fix[x];
    push(x);
    int mid = (lo + hi) >> 1;
    long long answer = 0;
    if (l <= mid) answer += ask(2 * x, lo, mid, l, r, now);
    if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r, now);
    return answer;
}

// old: n digits. Each event is {1, t, l, r} or {2, t, l, r}. Return the answers.
vector<long long> drySpells(const string& old, const vector<array<int, 4>>& events) {
    int n = (int)old.size(), q = (int)events.size();
    int size = 1;
    while (size < n) size *= 2;
    grow.assign(2 * size, 0);
    fix.assign(2 * size, 0);
    wake.assign(2 * size, 1000000000000000LL);
    last.assign(2 * size, 0);
    small.assign(2 * size, 1000000000000000LL);
    second.assign(2 * size, 1000000000000000LL);
    above.assign(2 * size, 0);
    many.assign(2 * size, 0);
    live.assign(2 * size, 0);
    for (int i = 0; i < n; i++) {
        small[size + i] = (old[i] - '0');
        many[size + i] = 1;
        refresh(size + i);
    }
    for (int x = size - 1; x > 0; x--) pull(x);
    vector<long long> out;
    for (int e = 0; e < q; e++) {
        int now = events[e][1], l = events[e][2], r = events[e][3];  // viz: event
        if (wake[1] <= now) advance(1, now);
        if (events[e][0] == 1) clean(1, 1, size, l, r, now);
        else out.push_back(ask(1, 1, size, l, r, now));
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string old;
    cin >> n >> q >> old;
    vector<array<int, 4>> events(q, array<int, 4>{});
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2] >> e[3];
    for (long long x : drySpells(old, events)) cout << x << '\n';
    return 0;
}
