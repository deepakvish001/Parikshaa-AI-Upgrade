#include <bits/stdc++.h>
using namespace std;

// aim and step are 0-indexed, questions hold days from 1. Return the answers in the same order.
vector<long long> totalWages(const vector<int>& aim, const vector<int>& step, const vector<pair<int, int>>& questions) {
    int n = aim.size(), size = n + 1, high = 1;
    while (high * 2 <= size) high *= 2;
    vector<long long> now(size + 1, 0), past(size + 1, 0), diff(n + 3, 0);
    vector<int> link(n + 3);
    for (int i = 0; i < n + 3; i++) link[i] = i;
    auto change = [&](int i, long long d, int day) {
        diff[i] += d;
        for (; i <= size; i += i & -i) now[i] += d, past[i] += d * day;
    };
    // the last recruit with courage of at least limit, and that courage
    auto lastAtLeast = [&](long long limit, int day) {
        int at = 0;
        long long have = 0;
        for (int jump = high; jump > 0; jump /= 2) {
            int p = at + jump;
            if (p <= day && have + now[p] >= limit) at = p, have += now[p];
        }
        return make_pair(at, have);
    };
    auto wages = [&](int i, int day) {
        long long value = 0, old = 0;
        for (; i > 0; i -= i & -i) value += now[i], old += past[i];
        return value * (day + 1) - old;
    };
    vector<vector<pair<int, int>>> leaving(n + 1);
    for (int j = 0; j < (int)questions.size(); j++) leaving[questions[j].second].push_back({questions[j].first, j});
    vector<long long> answer(questions.size());
    for (int day = 1; day <= n; day++) {
        long long a = aim[day - 1], s = step[day - 1];
        auto [front, have] = lastAtLeast(a + 1, day);
        int middle = day;
        long long seen = 0;
        if (a - s > 0) tie(middle, seen) = lastAtLeast(a - s, day);
        middle = max(middle, front);
        long long next = middle < day ? seen + diff[middle + 1] : 0;
        if (front > 0) change(1, -s, day), have -= s;
        if (middle > front) {
            change(front + 1, a - have - diff[front + 1], day);
            for (int i = front + 2;;) {
                while (link[i] != i) link[i] = link[link[i]], i = link[i];
                if (i > middle) break;
                if (diff[i] != 0) change(i, -diff[i], day);
                link[i] = i + 1;
            }
            if (middle < day) {
                change(middle + 1, next + s - a - diff[middle + 1], day);
                change(day + 1, -s, day);
            } else {
                change(day + 1, -a, day);
            }
        } else {
            change(front + 1, front > 0 ? 2 * s : s, day);
            change(day + 1, -s, day);
        }
        for (auto [l, j] : leaving[day]) {
            answer[j] = wages(l, day);  // viz: leave
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> aim(n), step(n);
    for (int& x : aim) cin >> x;
    for (int& x : step) cin >> x;
    vector<pair<int, int>> questions(q);
    for (auto& [l, r] : questions) cin >> l >> r;
    for (long long x : totalWages(aim, step, questions)) cout << x << '\n';
    return 0;
}
