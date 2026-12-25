#include <bits/stdc++.h>
using namespace std;

// queries[k] = {l1, r1, l2, r2}. Return one number per query.
vector<int> compareStretches(const vector<int>& colour, const vector<array<int, 4>>& queries) {
    int n = colour.size(), q = queries.size();
    vector<vector<pair<int, int>>> ends(n + 1);
    for (int k = 0; k < q; k++) {
        ends[queries[k][1]].push_back({2 * k, queries[k][0]});
        ends[queries[k][3]].push_back({2 * k + 1, queries[k][2]});
    }
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    vector<uint64_t> mark(100001), code(n + 1, 0);
    for (auto& m : mark) m = rng();
    vector<int> many(n + 1, 0), last(100001, 0);
    vector<pair<uint64_t, int>> got(2 * q);
    auto add = [&](int i, uint64_t value, int one) {
        for (; i <= n; i += i & -i) code[i] ^= value, many[i] += one;
    };
    auto prefix = [&](int i) {
        pair<uint64_t, int> out = {0, 0};
        for (; i; i &= i - 1) out.first ^= code[i], out.second += many[i];
        return out;
    };
    for (int r = 1; r <= n; r++) {
        int c = colour[r - 1];
        if (last[c]) add(last[c], mark[c], -1);
        add(r, mark[c], 1);
        last[c] = r;
        if (ends[r].empty()) continue;
        auto all = prefix(r);
        for (auto [slot, left] : ends[r]) {
            auto before = prefix(left - 1);
            got[slot] = {all.first ^ before.first, all.second - before.second};  // viz: stretch
        }
    }
    vector<int> answers(q);
    for (int k = 0; k < q; k++) answers[k] = got[2 * k] == got[2 * k + 1] ? got[2 * k].second : -1;
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> colour(n);
    for (int& c : colour) cin >> c;
    vector<array<int, 4>> queries(q);
    for (auto& s : queries) cin >> s[0] >> s[1] >> s[2] >> s[3];
    for (int a : compareStretches(colour, queries)) cout << a << '\n';
    return 0;
}
