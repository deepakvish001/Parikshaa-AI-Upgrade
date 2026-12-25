#include <bits/stdc++.h>
using namespace std;

static int houses;
static vector<long long> w0;
static vector<long long> w1;
static vector<long long> w2;
static vector<long long> e0;
static vector<long long> e1;
static vector<long long> e2;

/* From house s on the daily walk grows by a + b * i. All numbers are doubled to stay whole. */
static void startLine(int s, long long a, long long b, int t) {
    long long k = s - 1, f2 = b, f1 = 2 * a + b, f0 = -k * (f1 + b * k);
    for (int i = s; i <= houses; i += i & -i) {
        w0[i] += f0;
        w1[i] += f1;
        w2[i] += f2;
        e0[i] += f0 * t;
        e1[i] += f1 * t;
        e2[i] += f2 * t;
    }
}

/* Houses u..v-1: up from counter u, then down to counter v (u = 0 or v = houses + 1: no counter there). */
static void between(int u, int xu, int v, int xv, int sign, int t) {
    if (u == 0) {
        startLine(1, sign * (xv + v), -sign, t);
        startLine(v, -sign * (xv + v), sign, t);
    } else if (v > houses) {
        startLine(u, sign * (xu - u), sign, t);
    } else {
        int m = (xv + v - xu + u) / 2 + 1;  /* the first house that prefers v */
        startLine(u, sign * (xu - u), sign, t);
        startLine(m, sign * (xv + v - xu + u), -2 * sign, t);
        startLine(v, -sign * (xv + v), sign, t);
    }
}

/* What the houses 1..y have walked on the days 1..t. */
static long long walked(int y, int t) {
    long long a = 0, b = 0, c = 0, d = 0, e = 0, f = 0;
    for (int i = y; i > 0; i &= i - 1) {
        a += w0[i];
        b += w1[i];
        c += w2[i];
        d += e0[i];
        e += e1[i];
        f += e2[i];
    }
    return ((a + y * (b + y * c)) * (t + 1) - (d + y * (e + y * f))) / 2;
}

// Each event is {1, p, x} or {2, l, r}, one a day. Return the answers.
vector<long long> walkingTotal(int n, const vector<array<int, 3>>& events) {
    int q = (int)events.size();
    houses = n;
    w0.assign(n + 2, 0);
    w1.assign(n + 2, 0);
    w2.assign(n + 2, 0);
    e0.assign(n + 2, 0);
    e1.assign(n + 2, 0);
    e2.assign(n + 2, 0);
    vector<int> place(q + 3, 0);
    vector<int> extra(q + 3, 0);
    place[1] = n + 1;
    int m = 2;  // the useful counters from left to right, with a wall on both sides
    vector<long long> out;
    for (int t = 1; t <= q; t++) {
        int p = events[t - 1][1], x = events[t - 1][2];  // viz: event
        if (events[t - 1][0] == 2) {
            out.push_back(walked(x, t) - walked(p - 1, t));
            continue;
        }
        int i = (int)(lower_bound(place.begin(), place.begin() + m, p) - place.begin());
        if (place[i] <= n && extra[i] + place[i] - p <= x) continue;
        if (place[i - 1] > 0 && extra[i - 1] + p - place[i - 1] <= x) continue;
        int lo = i - 1, hi = i;
        while (place[lo] > 0 && x + p - place[lo] <= extra[lo]) lo--;
        while (place[hi] <= n && x + place[hi] - p <= extra[hi]) hi++;
        for (int j = lo; j < hi; j++) {
            if (place[j] > 0 || place[j + 1] <= n) between(place[j], extra[j], place[j + 1], extra[j + 1], -1, t);
        }
        between(place[lo], extra[lo], p, x, 1, t);
        between(p, x, place[hi], extra[hi], 1, t);
        memmove(&place[lo + 2], &place[hi], (m - hi) * sizeof(int));
        memmove(&extra[lo + 2], &extra[hi], (m - hi) * sizeof(int));
        m += lo + 2 - hi;
        place[lo + 1] = p;
        extra[lo + 1] = x;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> events(q, array<int, 3>{});
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (long long x : walkingTotal(n, events)) cout << x << '\n';
    return 0;
}
