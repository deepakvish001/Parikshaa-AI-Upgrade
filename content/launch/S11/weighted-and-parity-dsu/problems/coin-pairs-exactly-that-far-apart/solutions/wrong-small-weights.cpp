#include <bits/stdc++.h>
using namespace std;

// notes holds {a, b, d}. Return one number per note.
vector<long long> pairCounts(int n, long long T, const vector<array<int, 3>>& notes) {
    vector<int> group(n + 1);
    iota(group.begin(), group.end(), 0);
    vector<long long> value(n + 1, 0), out;
    vector<vector<int>> members(n + 1);
    vector<map<long long, int>> table(n + 1);
    long long pairs = 0;
    for (const auto& note : notes) {
        int ra = group[note[0]], rb = group[note[1]];
        if (ra != rb) {
            for (int r : {ra, rb})
                if (members[r].empty()) {
                    members[r] = {r};
                    table[r][0] = 1;
                }
            long long shift = value[note[0]] + note[2] - value[note[1]];
            if (members[ra].size() < members[rb].size()) { swap(ra, rb); shift = -shift; }
            auto& big = table[ra];
            for (const auto& entry : table[rb]) {
                long long v = entry.first + shift;
                auto it = big.find(v + T);
                if (it != big.end()) pairs += (long long)entry.second * it->second;
                if (T) {
                    it = big.find(v - T);
                    if (it != big.end()) pairs += (long long)entry.second * it->second;
                }
            }
            for (int coin : members[rb]) {
                group[coin] = ra;
                value[coin] = (int)(value[coin] + shift);
                big[value[coin]]++;
                members[ra].push_back(coin);
            }
            members[rb].clear();
            table[rb].clear();
        }
        out.push_back(pairs);  // viz: count
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long T;
    cin >> n >> q >> T;
    vector<array<int, 3>> notes(q);
    for (auto& note : notes) cin >> note[0] >> note[1] >> note[2];
    for (long long x : pairCounts(n, T, notes)) cout << x << '\n';
    return 0;
}
