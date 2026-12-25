#include <bits/stdc++.h>
using namespace std;

static vector<int> length;
static vector<int> ordered;
static vector<long long> first;
static vector<long long> last;
static vector<long long> total;
static vector<long long> put;
static vector<long long> more;

static void assign(int x, long long v) {
    first[x] = v;
    last[x] = v;
    put[x] = v;
    total[x] = v * length[x];
    ordered[x] = 1;
    more[x] = 0;
}

static void add(int x, long long v) {
    first[x] += v;
    last[x] += v;
    total[x] += v * length[x];
    more[x] += v;
}

static void push(int x) {
    if (put[x] >= 0) {
        assign(2 * x, put[x]);
        assign(2 * x + 1, put[x]);
        put[x] = -1;
    }
    if (more[x] > 0) {
        add(2 * x, more[x]);
        add(2 * x + 1, more[x]);
        more[x] = 0;
    }
}

static void pull(int x) {
    int a = 2 * x, b = 2 * x + 1;
    first[x] = first[a];
    last[x] = last[b];
    total[x] = total[a] + total[b];
    ordered[x] = ordered[a] == 1 && ordered[b] == 1 && last[a] <= first[b] ? 1 : 0;
}

/* slow: the latest time before this block. Returns the latest time after it. */
static long long follow(int x, int lo, int hi, int l, int r, long long slow) {
    if (l <= lo && hi <= r && ordered[x] == 1) {
        if (slow <= first[x]) return last[x];
        if (slow >= first[x]) {
            assign(x, slow);
            return slow;
        }
    }
    push(x);
    int mid = (lo + hi) >> 1;
    if (l <= mid) slow = follow(2 * x, lo, mid, l, r, slow);
    if (r > mid) slow = follow(2 * x + 1, mid + 1, hi, l, r, slow);
    pull(x);
    return slow;
}

static void delay(int x, int lo, int hi, int l, int r, int v) {
    if (l <= lo && hi <= r) {
        add(x, v);
        return;
    }
    push(x);
    int mid = (lo + hi) >> 1;
    if (l <= mid) delay(2 * x, lo, mid, l, r, v);
    if (r > mid) delay(2 * x + 1, mid + 1, hi, l, r, v);
    pull(x);
}

static long long ask(int x, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return total[x];
    push(x);
    int mid = (lo + hi) >> 1;
    long long answer = 0;
    if (l <= mid) answer += ask(2 * x, lo, mid, l, r);
    if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r);
    return answer;
}

// gaps: n digits. Each event is {1, l, r, 0}, {2, l, r, v} or {3, l, r, 0}. Return the answers.
vector<long long> exitTimes(const string& gaps, const vector<array<int, 4>>& events) {
    int n = (int)gaps.size(), q = (int)events.size();
    int size = 1;
    while (size < n) size *= 2;
    length.assign(2 * size, 1);
    ordered.assign(2 * size, 1);
    first.assign(2 * size, 0);
    last.assign(2 * size, 0);
    total.assign(2 * size, 0);
    put.assign(2 * size, -1);
    more.assign(2 * size, 0);
    int now = 0;
    for (int i = 0; i < size; i++) {
        if (i < n) now += (gaps[i] - '0');
        first[size + i] = now;
        last[size + i] = now;
        total[size + i] = now;
    }
    for (int x = size - 1; x > 0; x--) {
        length[x] = 2 * length[2 * x];
        pull(x);
    }
    vector<long long> out;
    for (int e = 0; e < q; e++) {
        int l = events[e][1], r = events[e][2];  // viz: event
        if (events[e][0] == 1) follow(1, 1, size, l, r, -1);
        else if (events[e][0] == 2) delay(1, 1, size, l, r, events[e][3]);
        else out.push_back(ask(1, 1, size, l, r));
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string gaps;
    cin >> n >> q >> gaps;
    vector<array<int, 4>> events(q, array<int, 4>{});
    for (auto& e : events) {
        cin >> e[0] >> e[1] >> e[2];
        if (e[0] == 2) cin >> e[3];
    }
    for (long long x : exitTimes(gaps, events)) cout << x << '\n';
    return 0;
}
