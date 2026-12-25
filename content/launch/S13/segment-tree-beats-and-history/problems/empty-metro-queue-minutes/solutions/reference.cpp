#include <bits/stdc++.h>
using namespace std;

struct Day {
    int size = 1;
    vector<long long> total, low;  // sum of the block, its lowest running total
    vector<int> fresh;             // lows of the right half not above the lowest of the left half

    explicit Day(int m) {
        while (size < m) size *= 2;
        total.assign(2 * size, 0);
        low.assign(2 * size, 0);
        fresh.assign(2 * size, 0);
        for (int x = size - 1; x > 0; x--) fresh[x] = lows(2 * x + 1, 0);
    }
    // How many running totals of block x are at most bar and at most all earlier ones of the block.
    int lows(int x, long long bar) const {
        int found = 0;
        while (x < size) {
            if (low[x] > bar) return found;
            x *= 2;
            if (low[x] > bar) {
                bar -= total[x];
                x++;
            } else {
                found += fresh[x / 2];
            }
        }
        return found + (low[x] <= bar);
    }
    void put(int j, int v) {
        int x = size + j;
        total[x] = low[x] = v;
        for (x /= 2; x > 0; x /= 2) {
            total[x] = total[2 * x] + total[2 * x + 1];
            low[x] = min(low[2 * x], total[2 * x] + low[2 * x + 1]);
            fresh[x] = lows(2 * x + 1, low[2 * x] - total[2 * x]);
        }
    }
    // bar is minus the queue just before the block; it is moved past the block.
    int walk(int x, int lo, int hi, int s, int e, long long& bar) const {
        if (lo > e) return 0;
        if (hi < s || (lo >= s && hi <= e)) {
            int found = lo >= s ? lows(x, bar) : 0;
            bar = min(bar, low[x]) - total[x];
            return found;
        }
        int mid = (lo + hi) / 2;
        int found = walk(2 * x, lo, mid, s, e, bar);
        return found + walk(2 * x + 1, mid + 1, hi, s, e, bar);
    }
};

// minutes: {l, r, v}. questions: {p, s, e}. Return the answers in the order of the questions.
vector<int> emptyMinutes(const vector<int>& people, const vector<array<int, 3>>& minutes, const vector<array<int, 3>>& questions) {
    int n = people.size(), m = minutes.size(), k = questions.size();
    vector<vector<int>> begin(n + 2), stop(n + 2), asked(n + 2);
    for (int j = 0; j < m; j++) {
        begin[minutes[j][0]].push_back(j);
        stop[minutes[j][1] + 1].push_back(j);
    }
    for (int i = 0; i < k; i++) asked[questions[i][0]].push_back(i);
    Day day(m);
    vector<int> out(k);
    for (int station = 1; station <= n; station++) {
        for (int j : stop[station]) day.put(j, 0);
        for (int j : begin[station]) day.put(j, minutes[j][2]);
        long long start = -(long long)people[station - 1];  // viz: station
        for (int i : asked[station]) {
            long long bar = start;
            out[i] = day.walk(1, 0, day.size - 1, questions[i][1] - 1, questions[i][2] - 1, bar);
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w, d, c, h;
    cin >> n >> w >> d >> c >> h;
    vector<int> people(n);
    for (int& a : people) cin >> a;
    vector<array<int, 3>> minutes(w * d), questions(c * h);
    for (int j = 0; j < w * d; j++) {
        if (j < w) cin >> minutes[j][0] >> minutes[j][1] >> minutes[j][2];
        else minutes[j] = minutes[j - w];
    }
    for (int i = 0; i < c * h; i++) {
        if (i % h == 0) cin >> questions[i][0] >> questions[i][1] >> questions[i][2];
        else questions[i] = {questions[i - 1][0] + 1, questions[i - 1][1], questions[i - 1][2]};
    }
    for (int a : emptyMinutes(people, minutes, questions)) cout << a << '\n';
    return 0;
}
