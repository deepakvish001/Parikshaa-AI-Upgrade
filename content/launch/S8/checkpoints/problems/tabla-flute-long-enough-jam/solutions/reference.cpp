#include <bits/stdc++.h>
using namespace std;

// meera and irfan are lists of {s, e}. Return {jams, minutes}.
pair<long long, long long> jamTime(const vector<pair<int, int>>& meera, const vector<pair<int, int>>& irfan, int need) {
    size_t i = 0, j = 0;
    long long jams = 0, total = 0;
    while (i < meera.size() && j < irfan.size()) {
        int common = std::min(meera[i].second, irfan[j].second) - std::max(meera[i].first, irfan[j].first);
        if (common >= need) {  // viz: pair
            jams++;
            total += common;
        }
        if (meera[i].second < irfan[j].second) i++;
        else j++;
    }
    return {jams, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, need;
    cin >> n >> m >> need;
    vector<pair<int, int>> a(n), b(m);
    for (auto& p : a) cin >> p.first >> p.second;
    for (auto& p : b) cin >> p.first >> p.second;
    auto answer = jamTime(a, b, need);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
