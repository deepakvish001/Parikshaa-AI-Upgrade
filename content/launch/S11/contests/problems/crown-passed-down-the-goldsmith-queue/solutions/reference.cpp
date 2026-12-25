#include <bits/stdc++.h>
using namespace std;

static pair<long long, long long> chain(int n, const vector<array<int, 4>>& smith, vector<int>& ends) {
    const long long mod = 1000000007;
    vector<int> skills;
    for (auto& x : smith) skills.push_back(x[0]);
    sort(skills.begin(), skills.end());
    skills.erase(unique(skills.begin(), skills.end()), skills.end());
    int size = 1;
    while (size < (int)skills.size()) size *= 2;
    vector<vector<int>> reach(2 * size);
    vector<vector<pair<int, int>>> place(n);
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return smith[a][0] + smith[a][1] < smith[b][0] + smith[b][1]; });
    for (int i : order) {
        int node = size + (lower_bound(skills.begin(), skills.end(), smith[i][0]) - skills.begin());
        for (; node; node >>= 1) {
            place[i].push_back({node, (int)reach[node].size()});
            reach[node].push_back(smith[i][0] + smith[i][1]);
        }
    }
    vector<vector<pair<int, long long>>> tree(2 * size);
    for (int k = 0; k < 2 * size; k++) tree[k].assign(reach[k].size() + 1, {0, 0});
    long long answer = 0, routes = 0;
    for (int j = 0; j < n; j++) {
        int s = smith[j][0], d = smith[j][2], v = smith[j][3];
        int lo = size + (lower_bound(skills.begin(), skills.end(), s - d) - skills.begin());
        int hi = size + (upper_bound(skills.begin(), skills.end(), s) - skills.begin());
        int best = 0;
        long long ways = 0;
        auto ask = [&](int node) {
            int k = reach[node].end() - lower_bound(reach[node].begin(), reach[node].end(), s);
            for (; k; k &= k - 1) {
                if (tree[node][k].first > best) best = tree[node][k].first, ways = tree[node][k].second;
                else if (tree[node][k].first == best) ways += tree[node][k].second;
            }
        };
        for (; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) ask(lo++);
            if (hi & 1) ask(--hi);
        }
        int total = best + v;
        ends[j] = total;
        ways = best ? ways % mod : 1;  // viz: take
        if (total > answer) answer = total, routes = ways;
        else if (total == answer) routes = (routes + ways) % mod;
        for (auto [node, p] : place[j]) {
            int m = reach[node].size();
            for (int k = m - p; k <= m; k += k & -k) {
                if (total > tree[node][k].first) tree[node][k] = {total, ways};
                else if (total == tree[node][k].first) tree[node][k].second = (tree[node][k].second + ways) % mod;
            }
        }
    }
    return {answer, routes};
}

// smith[i] = {s, r, d, v} in queue order. Return {total, best routes modulo 1000000007, goldsmiths in all of them}.
array<long long, 3> bestCrown(int n, const vector<array<int, 4>>& smith) {
    vector<int> ahead(n), behind(n);
    auto [answer, routes] = chain(n, smith, ahead);
    vector<array<int, 4>> mirrored(n);
    for (int i = 0; i < n; i++) {
        auto& x = smith[n - 1 - i];
        mirrored[i] = {100001 - x[0], x[2], x[1], x[3]};
    }
    chain(n, mirrored, behind);
    reverse(behind.begin(), behind.end());
    vector<pair<int, int>> spans;
    for (int i = 0; i < n; i++)
        if (ahead[i] + behind[i] - smith[i][3] == answer) spans.push_back({ahead[i] - smith[i][3], ahead[i]});
    sort(spans.begin(), spans.end());
    long long must = 0;
    int far = 0;
    for (size_t k = 0; k < spans.size(); k++) {
        auto [a, b] = spans[k];
        if (a >= far && (k + 1 == spans.size() || spans[k + 1].first >= b)) must++;
        if (b > far) far = b;
    }
    return {answer, routes, must};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 4>> smith(n);
    for (auto& x : smith) cin >> x[0] >> x[1] >> x[2] >> x[3];
    auto [total, routes, must] = bestCrown(n, smith);
    cout << total << ' ' << routes << ' ' << must << '\n';
    return 0;
}
