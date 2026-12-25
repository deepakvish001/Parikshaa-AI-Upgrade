#include <bits/stdc++.h>
using namespace std;

static void addAt(vector<int>& tree, int at, int x) {
    for (at++; at < (int)tree.size(); at += at & -at) tree[at] += x;
}

// For each boat, the step (in the given direction) of the latest partner seen before it, or -1.
static vector<int> nearestPartner(const vector<int>& a, const vector<int>& values, int D, bool forward) {
    int n = a.size(), size = 1;
    while (size < (int)values.size()) size *= 2;
    vector<int> tree(2 * size, -1), out(n, -1);
    for (int step = 0; step < n; step++) {
        int i = forward ? step : n - 1 - step;
        int lo = size + (lower_bound(values.begin(), values.end(), a[i] - D) - values.begin());
        int hi = size + (upper_bound(values.begin(), values.end(), a[i] + D) - values.begin());
        int best = -1;
        for (; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) best = max(best, tree[lo++]);
            if (hi & 1) best = max(best, tree[--hi]);
        }
        out[i] = best;
        for (int node = size + (lower_bound(values.begin(), values.end(), a[i]) - values.begin()); node; node >>= 1) tree[node] = step;
    }
    return out;
}

// races: {l, r}, 1-based and inclusive. Return the number that sits out each race.
vector<int> sitOut(int D, const vector<int>& lengths, const vector<pair<int, int>>& races) {
    int n = lengths.size(), q = races.size();
    vector<int> values = lengths;
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    vector<int> left = nearestPartner(lengths, values, D, true);
    vector<int> right = nearestPartner(lengths, values, D, false);
    for (int& s : right) s = s < 0 ? n : n - 1 - s;
    vector<vector<int>> enters(n), asked(n);
    for (int i = 0; i < n; i++)
        if (left[i] + 1 < n) enters[left[i] + 1].push_back(i);
    for (int j = 0; j < q; j++) asked[races[j].first - 1].push_back(j);
    vector<int> own(n + 1, 0), partner(n + 1, 0), answers(q, 0);
    auto change = [&](int i, int x) {
        addAt(own, i, x);
        if (right[i] < n) addAt(partner, right[i], x);
    };
    for (int l = 0; l < n; l++) {
        for (int i : enters[l]) {
            change(i, 1);  // viz: on
        }
        if (l && left[l - 1] < l - 1) change(l - 1, -1);
        for (int j : asked[l]) {
            int total = 0;
            for (int at = races[j].second; at; at &= at - 1) total += own[at] - partner[at];
            answers[j] = total;  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, D;
    cin >> n >> q >> D;
    vector<int> lengths(n);
    for (int& v : lengths) cin >> v;
    vector<pair<int, int>> races(q);
    for (auto& [l, r] : races) cin >> l >> r;
    for (int answer : sitOut(D, lengths, races)) cout << answer << '\n';
    return 0;
}
