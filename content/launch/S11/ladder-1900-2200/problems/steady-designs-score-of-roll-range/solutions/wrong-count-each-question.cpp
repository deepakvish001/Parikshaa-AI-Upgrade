#include <bits/stdc++.h>
using namespace std;

// c[1..n] are the designs, queries holds {l, r}. Return one score a query.
vector<int> steadyScores(int n, const vector<int>& c, const vector<pair<int, int>>& queries) {
    int q = queries.size();
    vector<int> slow(q);
    for (int k = 0; k < q; k++) {
        vector<int> seen(n + 1, 0), reach(n + 2, 0);
        int best = 0;
        for (int i = queries[k].first; i <= queries[k].second; i++) {
            int t = ++seen[c[i]];
            reach[t]++;
            if (t == best + 1 && reach[t] >= t) best = t;
        }
        slow[k] = best;
    }
    return slow;
    int block = std::max(1, (int)(n / sqrt((double)q)));
    vector<int> by(q), answer(q), times(n + 1, 0), at(n + 2, 0);
    iota(by.begin(), by.end(), 0);
    sort(by.begin(), by.end(), [&](int a, int b) {
        int x = queries[a].first / block, y = queries[b].first / block;
        if (x != y) return x < y;
        return x & 1 ? queries[a].second > queries[b].second : queries[a].second < queries[b].second;
    });
    int score = 0, left = 1, right = 0;
    auto add = [&](int design) {
        int t = ++times[design];
        at[t]++;
        if (t == score + 1 && at[t] >= t) score = t;  // viz: rise
    };
    auto drop = [&](int design) {
        int t = times[design]--;
        at[t]--;
        if (t == score && at[t] < t) score--;
    };
    for (int k : by) {
        auto [l, r] = queries[k];
        while (left > l) add(c[--left]);
        while (right < r) add(c[++right]);
        while (left < l) drop(c[left++]);
        while (right > r) drop(c[right--]);
        answer[k] = score;  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> c(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> c[i];
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int a : steadyScores(n, c, queries)) cout << a << '\n';
    return 0;
}
