#include <bits/stdc++.h>
using namespace std;

static vector<long long> top;
static vector<long long> second;
static vector<long long> marks;
static vector<long long> big;
static vector<long long> rest;
static vector<int> many;
static vector<int> fresh;

static void pull(int x) {
    int a = 2 * x, b = 2 * x + 1;
    marks[x] = marks[a] + marks[b];
    if (top[a] < top[b]) {
        a = 2 * x + 1;
        b = 2 * x;
    }
    top[x] = top[a];
    many[x] = many[a];
    long long other = top[b];
    if (top[a] == top[b]) {
        many[x] += many[b];
        other = second[b];
    }
    second[x] = second[a] > other ? second[a] : other;
}

/* g for the largest group of block x, o for all others, e new marks for the largest group. */
static void shift(int x, long long g, long long o, int e) {
    top[x] += g;
    second[x] += o;
    marks[x] += (long long)e * many[x];
    big[x] += g;
    rest[x] += o;
    fresh[x] += e;
}

static void push(int x) {
    int a = 2 * x, b = 2 * x + 1;
    long long p = top[a], q = top[b];
    if (p >= q) shift(a, big[x], rest[x], fresh[x]);
    else shift(a, rest[x], rest[x], 0);
    if (q >= top[a]) shift(b, big[x], rest[x], fresh[x]);
    else shift(b, rest[x], rest[x], 0);
    big[x] = 0;
    rest[x] = 0;
    fresh[x] = 0;
}

static void change(int x, int lo, int hi, int l, int r, int v) {
    if (l <= lo && hi <= r) {
        if (top[x] + v <= 0) {
            shift(x, v, v, 0);
            return;
        }
        if (second[x] + v < 0) {
            shift(x, -top[x], v, 1);
            return;
        }
    }
    push(x);
    int mid = (lo + hi) >> 1;
    if (l <= mid) change(2 * x, lo, mid, l, r, v);
    if (r > mid) change(2 * x + 1, mid + 1, hi, l, r, v);
    pull(x);
}

static long long ask(int x, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return marks[x];
    push(x);
    int mid = (lo + hi) >> 1;
    long long answer = 0;
    if (l <= mid) answer += ask(2 * x, lo, mid, l, r);
    if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r);
    return answer;
}

// gaps: n digits. Each event is {1, l, r, v} or {2, l, r, 0}. Return the answers.
vector<long long> floodMarks(const string& gaps, const vector<array<int, 4>>& events) {
    int n = (int)gaps.size(), q = (int)events.size();
    int size = 1;
    while (size < n) size *= 2;
    top.assign(2 * size, -1000000000000000LL);
    second.assign(2 * size, -1000000000000000LL);
    marks.assign(2 * size, 0);
    big.assign(2 * size, 0);
    rest.assign(2 * size, 0);
    many.assign(2 * size, 0);
    fresh.assign(2 * size, 0);
    for (int i = 0; i < n; i++) {
        top[size + i] = -(gaps[i] - '0');
        many[size + i] = 1;
    }
    for (int x = size - 1; x > 0; x--) pull(x);
    vector<long long> out;
    for (int e = 0; e < q; e++) {
        int l = events[e][1], r = events[e][2];  // viz: event
        if (events[e][0] == 1) change(1, 1, size, l, r, events[e][3]);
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
        if (e[0] == 1) cin >> e[3];
    }
    for (long long x : floodMarks(gaps, events)) cout << x << '\n';
    return 0;
}
