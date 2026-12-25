#include <bits/stdc++.h>
using namespace std;

// rides[i] = {s, p, e, q, f}. Return the largest total fare.
long long bestEarnings(const vector<array<int, 5>>& rides) {
    int n = rides.size();
    vector<array<int, 4>> marks;
    vector<int> keys;
    for (int i = 0; i < n; i++) {
        auto [s, p, e, q, f] = rides[i];
        marks.push_back({s - p, s + p, 0, i});
        marks.push_back({e - q, e + q, 1, i});
        keys.push_back(e + q);
    }
    sort(marks.begin(), marks.end());
    sort(keys.begin(), keys.end());
    vector<long long> tree(n + 1, 0), total(n, 0);
    long long answer = 0;
    for (auto [first, second, isStart, i] : marks) {
        if (!isStart) {
            int at = upper_bound(keys.begin(), keys.end(), second) - keys.begin();
            long long best = 0;
            for (; at > 0; at &= at - 1) best = max(best, tree[at]);
            total[i] = best + rides[i][4];  // viz: start
        } else {
            int at = lower_bound(keys.begin(), keys.end(), second) - keys.begin() + 1;
            for (; at <= n; at += at & -at) tree[at] = max(tree[at], total[i]);
            answer = max(answer, total[i]);  // viz: end
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 5>> rides(n);
    for (auto& ride : rides)
        for (int& x : ride) cin >> x;
    cout << bestEarnings(rides) << '\n';
    return 0;
}
