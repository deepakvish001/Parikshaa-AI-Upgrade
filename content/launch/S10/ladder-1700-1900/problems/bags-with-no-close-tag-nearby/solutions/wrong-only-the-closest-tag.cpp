#include <bits/stdc++.h>
using namespace std;

// position (from 1) of the latest earlier look-alike of each bag, 0 if none
vector<int> nearestBefore(const vector<long long>& w, long long D) {
    vector<long long> keys = w;
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    int size = 1;
    while (size < (int)keys.size()) size *= 2;
    vector<int> tree(2 * size, 0), found;
    for (int i = 1; i <= (int)w.size(); i++) {
        long long from = w[i - 1] - D, to = w[i - 1] + D;
        int a = size + (lower_bound(keys.begin(), keys.end(), from) - keys.begin());
        int b = size + (upper_bound(keys.begin(), keys.end(), to) - keys.begin());
        int best = 0;
        int me = lower_bound(keys.begin(), keys.end(), w[i - 1]) - keys.begin();
        for (int step = 0; step < (int)keys.size(); step++) {
            int low = me - step, high = me + step;
            if (low >= a - size && tree[size + low] > 0) best = tree[size + low];
            else if (high < b - size && tree[size + high] > 0) best = tree[size + high];
            if (best > 0 || (low < a - size && high >= b - size)) break;
        }
        found.push_back(best);
        for (int node = size + (lower_bound(keys.begin(), keys.end(), w[i - 1]) - keys.begin()); node > 0; node >>= 1) tree[node] = i;
    }
    return found;
}

vector<int> countClear(const vector<long long>& w, long long D, const vector<pair<int, int>>& queries) {
    int n = w.size(), q = queries.size();
    vector<int> left = nearestBefore(w, D);
    vector<int> back = nearestBefore(vector<long long>(w.rbegin(), w.rend()), D);
    vector<vector<array<int, 3>>> changes(n + 2);
    for (int i = 1; i <= n; i++) {
        int low = left[i - 1] + 1, high = n - back[n - i];
        changes[low].push_back({i, high, 1});
        changes[i + 1].push_back({i, high, -1});  // viz: bag
    }
    vector<vector<int>> asked(n + 1);
    for (int k = 0; k < q; k++) asked[queries[k].first].push_back(k);
    vector<int> tree(n + 2, 0), answer(q);
    auto add = [&](int at, int value) {
        for (; at <= n; at += at & -at) tree[at] += value;
    };
    for (int l = 1; l <= n; l++) {
        for (auto [first, last, sign] : changes[l]) {
            add(first, sign);
            add(last + 1, -sign);
        }
        for (int k : asked[l]) {
            int total = 0;
            for (int at = queries[k].second; at > 0; at &= at - 1) total += tree[at];
            answer[k] = total;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long D;
    cin >> n >> q >> D;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int x : countClear(w, D, queries)) cout << x << '\n';
    return 0;
}
