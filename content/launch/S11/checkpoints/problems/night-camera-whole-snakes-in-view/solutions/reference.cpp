#include <bits/stdc++.h>
using namespace std;

struct Dir {
    long long x, y;
    int turn;
};

static int halfOf(const Dir& a) {
    return a.y < 0 || (a.y == 0 && a.x < 0);
}

static bool before(const Dir& a, const Dir& b) {
    if (a.turn != b.turn) return a.turn < b.turn;
    int ha = halfOf(a), hb = halfOf(b);
    if (ha != hb) return ha < hb;
    return a.x * b.y - a.y * b.x > 0;
}
// (c, d) gives the width of the view; snakes[i] = {x1, y1, x2, y2}. Return the largest count.
int bestView(int c, int d, const vector<array<int, 4>>& snakes) {
    int n = snakes.size();
    vector<Dir> begins(2 * n), ends(2 * n), far(n);
    for (int i = 0; i < n; i++) {
        long long x1 = snakes[i][0], y1 = snakes[i][1], x2 = snakes[i][2], y2 = snakes[i][3];
        if (x1 * y2 - y1 * x2 < 0) {
            swap(x1, x2);
            swap(y1, y2);
        }
        Dir s = {x1, y1, 0}, e = {x2, y2, 0}, f = {x1 * c - y1 * d, x1 * d + y1 * c, 0};
        if (before(e, s)) e.turn = 1;
        if (before(f, s)) f.turn = 1;
        begins[i] = s;
        ends[i] = e;
        far[i] = f;
        s.turn++;
        e.turn++;
        begins[n + i] = s;
        ends[n + i] = e;
    }
    vector<int> byStart(2 * n), byEnd(2 * n), mine(n), state(2 * n, 0);
    iota(byStart.begin(), byStart.end(), 0);
    iota(byEnd.begin(), byEnd.end(), 0);
    iota(mine.begin(), mine.end(), 0);
    sort(byStart.begin(), byStart.end(), [&](int a, int b) { return before(begins[a], begins[b]); });
    sort(byEnd.begin(), byEnd.end(), [&](int a, int b) { return before(ends[a], ends[b]); });
    sort(mine.begin(), mine.end(), [&](int a, int b) { return before(begins[a], begins[b]); });
    int best = 0, seen = 0, gone = 0, come = 0;
    for (int i : mine) {
        while (gone < 2 * n && before(begins[byStart[gone]], begins[i])) {
            int j = byStart[gone++];
            if (state[j] == 1) seen--;
            state[j] = 2;
        }
        while (come < 2 * n && !before(far[i], ends[byEnd[come]])) {
            int j = byEnd[come++];
            if (state[j] == 0) {
                state[j] = 1;
                seen++;
            }
        }
        best = max(best, seen);  // viz: view
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c, d;
    cin >> n >> c >> d;
    vector<array<int, 4>> snakes(n);
    for (auto& s : snakes)
        for (int& x : s) cin >> x;
    cout << bestView(c, d, snakes) << '\n';
    return 0;
}
