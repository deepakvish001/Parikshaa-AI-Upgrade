#include <bits/stdc++.h>
using namespace std;

// s[i] is the strength of crane i + 1, t[j] a minute. Return the q leaders, -1 after the flight.
vector<int> leaders(int n, int q, const vector<long long>& s, const vector<long long>& t) {
    vector<long long> ordered = s, plain(n + 1, 0), square(n + 1, 0);
    sort(ordered.begin(), ordered.end());
    for (int i = 0; i < n; i++) {
        plain[i + 1] = plain[i] + ordered[i];
        square[i + 1] = square[i] + ordered[i] * (ordered[i] + 1) / 2;
    }
    auto minutes = [&](long long r) {
        int gone = upper_bound(ordered.begin(), ordered.end(), r) - ordered.begin();
        return square[gone] + r * (plain[n] - plain[gone]) - (n - gone) * (r * (r - 1) / 2);
    };
    vector<int> out(q, -1);
    vector<tuple<long long, long long, int>> asks;
    for (int j = 0; j < q; j++) {
        if (t[j] > square[n]) continue;
        long long low = 1, high = ordered[n - 1];
        while (low < high) {
            long long mid = (low + high) / 2;
            if (minutes(mid) >= t[j]) high = mid;
            else low = mid + 1;
        }
        asks.push_back({low, (int)(t[j] - minutes(low - 1)), j});
    }
    sort(asks.begin(), asks.end());
    vector<long long> num(n + 1, 0), total(n + 1, 0);
    auto change = [&](int i, long long c, long long v) {
        for (; i <= n; i += i & -i) {
            num[i] += c;
            total[i] += v;
        }
    };
    vector<pair<long long, int>> weakest;
    for (int i = 0; i < n; i++) {
        change(i + 1, 1, s[i]);
        weakest.push_back({s[i], i});
    }
    sort(weakest.begin(), weakest.end());
    int removed = 0, top = 1;
    while (top * 2 <= n) top *= 2;
    for (auto [r, rest, j] : asks) {
        while (weakest[removed].first < r) {
            change(weakest[removed].second + 1, -1, -weakest[removed].first);
            removed++;
        }
        int pos = 0;
        for (int step = top; step; step >>= 1) {
            if (pos + step > n) continue;
            long long here = total[pos + step] - num[pos + step] * (r - 1);
            if (here < rest) {
                pos += step;
                rest -= here;
            }
        }
        out[j] = pos + 1;  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> s(n), t(q);
    for (auto& v : s) cin >> v;
    for (auto& v : t) cin >> v;
    vector<int> out = leaders(n, q, s, t);
    for (int j = 0; j < q; j++) cout << out[j] << (j + 1 < q ? ' ' : '\n');
    return 0;
}
