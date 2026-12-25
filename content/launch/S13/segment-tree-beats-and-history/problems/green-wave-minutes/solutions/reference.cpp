#include <bits/stdc++.h>
using namespace std;

static int leaves;
static int height;
static vector<int> colour;
static vector<int> step;
static vector<int> turn;
static vector<long long> own;
static vector<long long> c0;
static vector<long long> c1;
static vector<long long> c2;
static vector<long long> debt;
static vector<long long> d0;
static vector<long long> d1;
static vector<long long> d2;

/* Turns all signals of block x by k steps. A start of colour 0, 1, 2 adds a, b, c to the debt. */
static void turnBlock(int x, int k, long long a, long long b, long long c) {
    long long p = c0[x], q = c1[x], r = c2[x];
    debt[x] += p * a + q * b + r * c;
    if (x >= leaves) {
        int i = x - leaves;
        own[i] += colour[i] == 0 ? a : colour[i] == 1 ? b : c;
        colour[i] = (colour[i] + k) % 3;
    }
    int s = turn[x];
    if (s == 0) {
        d0[x] += a;
        d1[x] += b;
        d2[x] += c;
    } else if (s == 1) {
        d0[x] += b;
        d1[x] += c;
        d2[x] += a;
    } else {
        d0[x] += c;
        d1[x] += a;
        d2[x] += b;
    }
    if (k == 1) {
        c0[x] = r;
        c1[x] = p;
        c2[x] = q;
    } else if (k == 2) {
        c0[x] = q;
        c1[x] = r;
        c2[x] = p;
    }
    turn[x] = (s + k) % 3;
}

static void pull(int x) {
    c0[x] = c0[2 * x] + c0[2 * x + 1];
    c1[x] = c1[2 * x] + c1[2 * x + 1];
    c2[x] = c2[2 * x] + c2[2 * x + 1];
    debt[x] = debt[2 * x] + debt[2 * x + 1];
}

static void pushPath(int leaf) {
    for (int h = height; h > 0; h--) {
        int x = leaf >> h;
        turnBlock(2 * x, turn[x], d0[x], d1[x], d2[x]);
        turnBlock(2 * x + 1, turn[x], d0[x], d1[x], d2[x]);
        turn[x] = 0;
        d0[x] = 0;
        d1[x] = 0;
        d2[x] = 0;
    }
}

/* Signal i is a start if its colour differs from that of signal i - 1. */
static void setStep(int i, int value, int t) {
    int change = (value != 0 ? 1 : 0) - (step[i] != 0 ? 1 : 0), x = leaves + i;
    step[i] = value;
    if (colour[i] == 0) c0[x] += change;
    if (colour[i] == 2) c2[x] += change;
    if (colour[i] == 1) {
        c1[x] += change;
        debt[x] += (long long)change * t;
    }
}

// lights: "R", "G" or "Y" of signals 1..n. Each event is {1, t, l, r, k} or {2, t, l, r, 0}. Return the answers.
vector<long long> greenWaves(const string& lights, const vector<array<int, 5>>& events) {
    int n = (int)lights.size(), q = (int)events.size();
    leaves = 2;
    height = 1;
    while (leaves < n + 2) {
        leaves *= 2;
        height++;
    }
    colour.assign(leaves, 0);
    step.assign(leaves, 1);
    own.assign(leaves, 0);
    turn.assign(2 * leaves, 0);
    c0.assign(2 * leaves, 0);
    c1.assign(2 * leaves, 0);
    c2.assign(2 * leaves, 0);
    debt.assign(2 * leaves, 0);
    d0.assign(2 * leaves, 0);
    d1.assign(2 * leaves, 0);
    d2.assign(2 * leaves, 0);
    for (int i = 1; i <= n; i++) {
        colour[i] = lights[i - 1] == 'R' ? 0 : lights[i - 1] == 'G' ? 1 : 2;
        if (i > 1) step[i] = (colour[i] - colour[i - 1] + 3) % 3;
        if (step[i] != 0 && colour[i] == 0) c0[leaves + i] = 1;
        if (step[i] != 0 && colour[i] == 1) c1[leaves + i] = 1;
        if (step[i] != 0 && colour[i] == 2) c2[leaves + i] = 1;
    }
    for (int x = leaves - 1; x > 0; x--) pull(x);
    vector<long long> out;
    for (int e = 0; e < q; e++) {
        int t = events[e][1], l = events[e][2], r = events[e][3];  // viz: event
        int a = leaves + l, b = leaves + r + 1;
        pushPath(a);
        pushPath(b);
        if (events[e][0] == 1) {
            int k = events[e][4];
            if (l > 1) setStep(l, (step[l] + k) % 3, t);
            if (r < n) setStep(r + 1, (step[r + 1] - k + 3) % 3, t);
            int one = k == 1 ? t : 0, two = k == 1 ? 0 : t;
            turnBlock(a, k, one, -t, two);
            while (a > 1) {
                if ((a ^ b) != 1 && a != b) {
                    if (a % 2 == 0) turnBlock(a + 1, k, one, -t, two);
                    if (b % 2 == 1) turnBlock(b - 1, k, one, -t, two);
                }
                a >>= 1;
                b >>= 1;
                pull(a);
                pull(b);
            }
        } else {
            long long green = colour[l] == 1 ? 1 : 0;
            long long late = own[l];
            while ((a ^ b) != 1) {
                if (a % 2 == 0) {
                    green += c1[a + 1];
                    late += debt[a + 1];
                }
                if (b % 2 == 1) {
                    green += c1[b - 1];
                    late += debt[b - 1];
                }
                a >>= 1;
                b >>= 1;
            }
            out.push_back(green * t - late);
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string lights;
    cin >> n >> q >> lights;
    vector<array<int, 5>> events(q, array<int, 5>{});
    for (auto& e : events) {
        cin >> e[0] >> e[1] >> e[2] >> e[3];
        if (e[0] == 1) cin >> e[4];
    }
    for (long long x : greenWaves(lights, events)) cout << x << '\n';
    return 0;
}
