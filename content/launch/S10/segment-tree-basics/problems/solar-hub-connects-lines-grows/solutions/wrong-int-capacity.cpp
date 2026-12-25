#include <bits/stdc++.h>
using namespace std;

// events[j] = {1, i, x} load of line i becomes x, {2, s, 0} trial from capacity s.
vector<pair<long long, int>> hubRuns(const vector<int>& load, const vector<array<int, 3>>& events) {
    vector<int> values(load);
    for (const auto& e : events)
        if (e[0] == 1) values.push_back(e[2]);
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int size = 1;
    while (size <= (int)values.size()) size *= 2;
    vector<long long> total(2 * size, 0);
    vector<int> count(2 * size, 0), now(load);
    auto put = [&](int value, int sign) {
        int node = size + (lower_bound(values.begin(), values.end(), value) - values.begin());
        for (; node > 0; node /= 2) {
            total[node] += (long long)sign * value;
            count[node] += sign;
        }
    };
    for (int value : load) put(value, 1);
    vector<pair<long long, int>> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            put(now[e[1] - 1], -1);
            put(e[2], 1);
            now[e[1] - 1] = e[2];
            continue;
        }
        long long capacity = e[1];
        int lines = 0;
        while (true) {
            long long have = 0;
            lines = 0;
            int end = upper_bound(values.begin(), values.end(), capacity) - values.begin();
            for (int lo = size, hi = size + end; lo < hi; lo /= 2, hi /= 2)
                if (hi & 1) {
                    --hi;
                    have += total[hi];
                    lines += count[hi];
                }
            if (e[1] + have == capacity) break;  // viz: jump
            capacity = e[1] + have;
        }
        int small = capacity;
        answers.push_back({small, lines});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> load(n);
    for (int& d : load) cin >> d;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (auto [capacity, lines] : hubRuns(load, events)) cout << capacity << ' ' << lines << '\n';
    return 0;
}
