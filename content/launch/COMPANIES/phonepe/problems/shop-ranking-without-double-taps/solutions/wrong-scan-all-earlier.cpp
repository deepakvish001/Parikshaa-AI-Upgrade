#include <bits/stdc++.h>
using namespace std;

struct Pay {
    int time, payer, shop, amount;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, w;
    cin >> n >> k >> w;
    vector<Pay> counted;
    map<int, long long> total;
    map<int, set<int>> people;
    for (int i = 0; i < n; i++) {
        Pay r;
        cin >> r.time >> r.payer >> r.shop >> r.amount;
        bool twice = false;
        for (int j = (int)counted.size() - 1; j >= 0 && r.time - counted[j].time <= w; j--) {
            const Pay& c = counted[j];
            if (c.payer == r.payer && c.shop == r.shop && c.amount == r.amount) {
                twice = true;
                break;
            }
        }
        if (!twice) {
            counted.push_back(r);
            total[r.shop] += r.amount;
            people[r.shop].insert(r.payer);
        }
    }
    vector<array<long long, 3>> rows;
    for (auto& e : total) rows.push_back({-e.second, -(long long)people[e.first].size(), e.first});
    sort(rows.begin(), rows.end());
    for (int i = 0; i < (int)rows.size() && i < k; i++) cout << rows[i][2] << ' ' << -rows[i][0] << ' ' << -rows[i][1] << '\n';
    return 0;
}
