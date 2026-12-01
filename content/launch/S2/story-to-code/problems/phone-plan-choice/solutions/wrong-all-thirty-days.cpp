#include <bits/stdc++.h>
using namespace std;

struct Choice {
    long long cost;
    string name;
};

// Wrong: the daily plan is priced for all 30 days, as if data were used every day.
// The used list is never read, so a month with few data days looks too costly.
Choice choosePlan(long long d, long long m, const vector<int>& used) {
    long long daily = d * 30;
    if (daily < m) return {daily, "DAILY"};
    if (m < daily) return {m, "MONTHLY"};
    return {m, "SAME"};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long d, m;
    cin >> d >> m;
    vector<int> used(30);
    for (int i = 0; i < 30; i++) cin >> used[i];
    Choice c = choosePlan(d, m, used);
    cout << c.cost << ' ' << c.name << '\n';
    return 0;
}
