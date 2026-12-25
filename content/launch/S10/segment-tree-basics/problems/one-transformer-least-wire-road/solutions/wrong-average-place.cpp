#include <bits/stdc++.h>
using namespace std;

// events[j] = {1, i, v} pole i now serves v houses, {2, l, r} question.
vector<long long> wireNeeded(const vector<int>& x, const vector<int>& w, const vector<array<int, 3>>& events) {
    int n = x.size(), size = 1;
    while (size <= n) size *= 2;
    vector<long long> count(2 * size, 0), moment(2 * size, 0);
    for (int i = 0; i < n; i++) {
        count[size + i] = w[i];
        moment[size + i] = (long long)w[i] * x[i];
    }
    for (int node = size - 1; node > 0; node--) {
        count[node] = count[2 * node] + count[2 * node + 1];
        moment[node] = moment[2 * node] + moment[2 * node + 1];
    }
    auto prefix = [&](const vector<long long>& tree, int end) {
        long long total = 0;
        for (int lo = size, hi = size + end; lo < hi; lo /= 2, hi /= 2)
            if (hi & 1) total += tree[--hi];
        return total;
    };
    vector<long long> answers;
    for (const auto& e : events) {
        int a = e[1], b = e[2];
        if (e[0] == 1) {
            long long more = b - count[size + a - 1];
            for (int node = size + a - 1; node > 0; node /= 2) {
                count[node] += more;
                moment[node] += more * x[a - 1];
            }
            continue;
        }
        long long before = prefix(count, a - 1), upto = prefix(count, b), houses = upto - before;
        if (houses == 0) {
            answers.push_back(0);
            continue;
        }
        long long need = before + (houses + 1) / 2;
        int node = 1;
        while (node < size) {
            node *= 2;
            if (count[node] < need) {  // viz: down
                need -= count[node];
                node++;
            }
        }
        long long mean = (prefix(moment, b) - prefix(moment, a - 1)) / houses;
        int p = lower_bound(x.begin() + a - 1, x.begin() + b, mean) - x.begin();
        if (p >= b) p = b - 1;
        if (p > a - 1 && mean - x[p - 1] <= x[p] - mean) p--;
        long long near = prefix(count, p + 1), nearMoment = prefix(moment, p + 1);
        long long left = x[p] * (near - before) - (nearMoment - prefix(moment, a - 1));
        long long right = (prefix(moment, b) - nearMoment) - x[p] * (upto - near);
        answers.push_back(left + right);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> x(n), w(n);
    for (int& v : x) cin >> v;
    for (int& v : w) cin >> v;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (long long v : wireNeeded(x, w, events)) cout << v << '\n';
    return 0;
}
