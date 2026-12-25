#include <bits/stdc++.h>
using namespace std;

struct Group {
    bool two;
    int size;
    long long diff, total;
};
// value[i] belongs to room i + 1, edges holds pairs of room numbers. Return 0, 1 or -1.
int oneLink(int n, const vector<long long>& value, const vector<pair<int, int>>& edges) {
    vector<vector<int>> near(n);
    for (auto [a, b] : edges) {
        near[a - 1].push_back(b - 1);
        near[b - 1].push_back(a - 1);
    }
    vector<int> colour(n, 0);
    vector<Group> bad;
    bool oddGroupExists = false;
    for (int start = 0; start < n; start++) {
        if (colour[start]) continue;
        colour[start] = 1;
        vector<int> group = {start};
        bool twoColour = true;
        long long diff = 0, total = 0;
        for (size_t head = 0; head < group.size(); head++) {
            int room = group[head];
            diff += colour[room] * value[room];  // viz: visit
            total += value[room];
            for (int other : near[room]) {
                if (!colour[other]) {
                    colour[other] = -colour[room];
                    group.push_back(other);
                } else if (colour[other] == colour[room]) {
                    twoColour = false;
                }
            }
        }
        if (!twoColour) oddGroupExists = true;
        if (twoColour ? diff != 0 : total % 2 != 0) bad.push_back({twoColour, (int)group.size(), diff, total});
    }
    if (bad.empty()) return 0;
    if (bad.size() > 2) return -1;
    bool ok;
    if (bad.size() == 1) {
        ok = bad[0].two && bad[0].total % 2 == 0 && (bad[0].size >= 3 || oddGroupExists);
    } else {
        Group a = bad[0], b = bad[1];
        if (!(a.two && b.two)) ok = (a.total + b.total) % 2 == 0;
        else if (a.size == 1 && b.size == 1) ok = a.diff == b.diff;
        else ok = llabs(a.diff) == llabs(b.diff);
    }
    return ok ? 1 : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> value(n);
    for (auto& v : value) cin >> v;
    vector<pair<int, int>> edges(m);
    for (auto& [a, b] : edges) cin >> a >> b;
    cout << oneLink(n, value, edges) << '\n';
    return 0;
}
