#include <bits/stdc++.h>
using namespace std;

// most lead changes from margin d, when the last leader is last (1 or -1), with up and down ballots left
long long swings(long long d, int last, long long up, long long down) {
    int other = -last;
    long long need = llabs(d + last);
    long long have = other == 1 ? up : down;
    if (have < need) return 0;
    long long first = (have - need) / 2;
    long long second = (other == 1 ? down : up) / 2;
    return 1 + (second <= first ? 2 * second : 2 * first + 1);
}

// a[i], b[i] are the votes in photo i. Return the most lead changes, or -1.
long long maxLeadChanges(const vector<long long>& a, const vector<long long>& b) {
    vector<pair<long long, long long>> photos;
    for (size_t i = 0; i < a.size(); i++) photos.push_back({a[i] + b[i], a[i]});
    sort(photos.begin(), photos.end());
    long long x = 0, y = 0;
    long long best[3] = {-1, 0, -1};  // index = last leader + 1
    for (auto& photo : photos) {
        long long p = photo.second, q = photo.first - photo.second;
        long long up = p - x, down = q - y;
        if (up < 0 || down < 0) return -1;
        if (up + down == 0) continue;
        long long next[3] = {-1, -1, -1};
        auto relax = [&](long long margin, int leader, long long u, long long v, long long c) {
            long long k = swings(margin, leader, u, v);
            int end = k % 2 == 0 ? leader : -leader;
            if (p != q) end = p > q ? 1 : -1;
            next[end + 1] = max(next[end + 1], c + k);  // viz: gap
        };
        for (int last = -1; last <= 1; last++) {
            long long count = best[last + 1];
            if (count < 0) continue;
            if (last != 0) {
                relax(x - y, last, up, down, count);
            } else {
                if (up > 0) relax(1, 1, up - 1, down, count);
                if (down > 0) relax(-1, -1, up, down - 1, count);
            }
        }
        for (int i = 0; i < 3; i++) best[i] = next[i];
        x = p;
        y = q;
    }
    return max({best[0], best[1], best[2]});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << maxLeadChanges(a, b) << '\n';
    return 0;
}
