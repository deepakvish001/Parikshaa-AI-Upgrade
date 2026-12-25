#include <bits/stdc++.h>
using namespace std;

// log is a string, gaps is a list of g. Return one count for each g.
vector<long long> countHabits(const string& log, const vector<int>& gaps) {
    int n = log.size();
    vector<int> order(n), rnk(log.begin(), log.end());
    vector<pair<long long, int>> keys(n);
    for (int width = 1;; width *= 2) {
        for (int i = 0; i < n; i++) keys[i] = {rnk[i] * 100000LL + (i + width < n ? rnk[i + width] + 1 : 0), i};
        std::sort(keys.begin(), keys.end());
        int groups = 0;
        for (int p = 0; p < n; p++) {
            if (p && keys[p].first != keys[p - 1].first) groups++;
            order[p] = keys[p].second;
            rnk[order[p]] = groups;
        }
        if (groups == n - 1) break;
    }
    vector<int> common(n + 1, 0);
    for (int i = 0, same = 0; i < n; i++) {
        if (rnk[i] == 0) { same = 0; continue; }
        int j = order[rnk[i] - 1];
        while (i + same < n && j + same < n && log[i + same] == log[j + same]) same++;
        common[rnk[i]] = same;
        if (same) same--;
    }
    vector<long long> ramp(n + 1, 0), total(n + 1, 0);
    vector<array<int, 3>> stack = {{0, n, -1}};
    for (int p = 1; p <= n; p++) {
        int here = common[p], low = order[p - 1], high = order[p - 1];
        while (stack.back()[0] > here) {
            auto [depth, a, b] = stack.back();
            stack.pop_back();
            low = std::min(low, a);
            high = std::max(high, b);
            int above = std::max(here, stack.back()[0]), spread = high - low;
            if (spread > above) {
                ramp[spread - above]++;  // viz: group
                if (spread > depth) ramp[spread - depth]--;
            }
        }
        if (stack.back()[0] == here) {
            stack.back()[1] = std::min(stack.back()[1], low);
            stack.back()[2] = std::max(stack.back()[2], high);
        } else {
            stack.push_back({here, low, high});
        }
    }
    long long bigger = 0;
    for (int g = n - 1; g >= 0; g--) {
        bigger += ramp[g + 1];
        total[g] = total[g + 1] + bigger;
    }
    vector<long long> answers;
    for (int g : gaps) answers.push_back(total[g]);  // viz: ask
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string log;
    cin >> n >> q >> log;
    vector<int> gaps(q);
    for (int& g : gaps) cin >> g;
    for (long long x : countHabits(log, gaps)) cout << x << '\n';
    return 0;
}
