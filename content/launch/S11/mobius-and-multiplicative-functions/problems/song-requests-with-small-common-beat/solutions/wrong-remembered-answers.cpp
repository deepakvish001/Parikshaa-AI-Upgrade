#include <bits/stdc++.h>
using namespace std;

vector<long long> mixCounts(const vector<array<int, 3>>& events) {
    const int TOP = 100001;
    vector<int> mu(TOP, 0), count_(TOP, 0);
    vector<vector<int>> divisors(TOP), prefix(TOP);
    mu[1] = 1;
    for (int d = 1; d < TOP; d++) {
        for (int x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
        for (int x = d; x < TOP; x += d) divisors[x].push_back(d);
    }
    for (int d = 1; d < TOP; d++) {
        prefix[d].push_back(0);
        for (int g : divisors[d]) prefix[d].push_back(prefix[d].back() + mu[d / g]);
    }
    vector<long long> answers;
    map<pair<int, int>, long long> seen;
    for (auto& [kind, x, k] : events) {
        if (kind == 3 && seen.count({x, k})) {
            answers.push_back(seen[{x, k}]);
            continue;
        }
        if (kind != 3) {
            for (int d : divisors[x]) count_[d] += kind == 1 ? 1 : -1;
            continue;
        }
        long long total = 0;
        for (int d : divisors[x]) {
            int at = upper_bound(divisors[d].begin(), divisors[d].end(), k) - divisors[d].begin();
            total += (long long)count_[d] * prefix[d][at];  // viz: weigh
        }
        answers.push_back(total);  // viz: answer
        seen[{x, k}] = total;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<int, 3>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1];
        e[2] = 0;
        if (e[0] == 3) cin >> e[2];
    }
    for (long long v : mixCounts(events)) cout << v << '\n';
    return 0;
}
