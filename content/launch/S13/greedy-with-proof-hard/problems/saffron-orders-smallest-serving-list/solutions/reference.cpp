#include <bits/stdc++.h>
using namespace std;

// p and d are 0-based. Return the list of order numbers (from 1), or an empty one if there is none.
vector<int> servingList(int n, const vector<int>& p, const vector<int>& d) {
    const long long FAR = 1LL << 40;  // slack of an order that is packed already
    const int NONE = n + 1;
    vector<int> queue(n), place(n);
    for (int i = 0; i < n; i++) queue[i] = i;
    stable_sort(queue.begin(), queue.end(), [&](int a, int b) { return d[a] < d[b]; });
    int size = 1;
    while (size < n + 1) size *= 2;
    // The slack of place x is the sum of step[0..x] minus the time of now.
    vector<long long> step(2 * size, 0), low(2 * size, 0);
    vector<vector<int>> small(4, vector<int>(2 * size, NONE));  // smallest waiting number, by packing time
    long long total = 0;
    for (int x = 0; x < n; x++) {
        int i = queue[x];
        total += p[i];
        if (total > d[i]) return {};
        place[i] = x;
        step[size + x] = low[size + x] = d[i] - (x ? d[queue[x - 1]] : 0) - p[i];
        small[p[i]][size + x] = i + 1;
    }
    auto pull = [&](int x) {
        step[x] = step[2 * x] + step[2 * x + 1];
        low[x] = min(low[2 * x], step[2 * x] + low[2 * x + 1]);
    };
    for (int x = size - 1; x > 0; x--) {
        pull(x);
        for (int t = 1; t <= 3; t++) small[t][x] = min(small[t][2 * x], small[t][2 * x + 1]);
    }
    auto change = [&](int x, long long more) {
        x += size;
        step[x] += more;
        low[x] += more;
        for (x /= 2; x > 0; x /= 2) pull(x);
    };
    vector<int> order;
    long long now = 0;
    for (int round = 0; round < n; round++) {
        int best = NONE;
        for (int t = 1; t <= 3; t++) {
            if (low[1] >= now + t) {
                best = min(best, small[t][1]);
                continue;
            }
            int x = 1;
            long long done = 0;
            while (x < size) {
                x *= 2;
                if (done + low[x] >= now + t) {  // the whole left half has enough slack
                    done += step[x];
                    best = min(best, small[t][x]);
                    x++;
                }
            }
            best = min(best, small[t][x]);
        }
        int i = best - 1;
        now += p[i];
        order.push_back(best);  // viz: pack
        vector<int>& own = small[p[i]];
        int x = size + place[i];
        own[x] = NONE;
        for (x /= 2; x > 0; x /= 2) own[x] = min(own[2 * x], own[2 * x + 1]);
        change(place[i], p[i] + FAR);
        change(place[i] + 1, -FAR);
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n), d(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> d[i];
    vector<int> order = servingList(n, p, d);
    if (order.empty()) order.push_back(-1);
    for (size_t i = 0; i < order.size(); i++) cout << order[i] << (i + 1 < order.size() ? ' ' : '\n');
    return 0;
}
