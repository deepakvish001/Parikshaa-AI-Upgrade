#include <bits/stdc++.h>
using namespace std;

struct Note { int a, b; long long d; };

// Note: a earns d more than b. Return one number per note, -1 for a thrown-away one.
vector<long long> gapPairs(int n, long long k, const vector<Note>& notes) {
    vector<int> group(n + 1);
    vector<long long> wage(n + 1, 0), out;
    vector<vector<int>> members(n + 1);
    vector<map<long long, int>> seen(n + 1);
    for (int i = 1; i <= n; i++) {
        group[i] = i;
        members[i] = {i};
        seen[i][0] = 1;
    }
    long long total = 0;
    for (auto [a, b, d] : notes) {
        int x = group[a], y = group[b];
        if (x == y) {
            if (wage[a] - wage[b] != d) {
                out.push_back(-1);  // viz: bad
                continue;
            }
        } else {
            if (members[x].size() < members[y].size()) {
                swap(a, b);
                swap(x, y);
                d = -d;
            }
            long long shift = wage[a] - d - wage[b];
            auto& table = seen[x];
            for (int w : members[y]) {
                long long value = wage[w] + shift;
                auto it = table.find(value - k);
                if (it != table.end()) total += it->second;
                if (k) {
                    it = table.find(value + k);
                    if (it != table.end()) total += it->second;
                }
            }
            for (int w : members[y]) {
                wage[w] += shift;
                group[w] = x;
                table[wage[w]]++;
                members[x].push_back(w);
            }
            members[y].clear();
            seen[y].clear();
        }
        out.push_back(total);  // viz: ok
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long k;
    cin >> n >> q >> k;
    vector<Note> notes(q);
    for (auto& t : notes) cin >> t.a >> t.b >> t.d;
    for (long long x : gapPairs(n, k, notes)) cout << x << '\n';
    return 0;
}
