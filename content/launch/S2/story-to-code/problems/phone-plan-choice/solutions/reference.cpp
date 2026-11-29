#include <bits/stdc++.h>
using namespace std;

struct Choice {
    long long cost;
    string name;
};

// Count only the days with data: the daily plan charges d for each of them.
// d * days can reach 3 * 10^10, so every price is a long long.
Choice choosePlan(long long d, long long m, const vector<int>& used) {
    long long days = 0;
    for (int i = 0; i < (int)used.size(); i++) {
        if (used[i] == 1) {
            days++;  // viz: count
        }
    }
    long long daily = d * days;  // viz: decide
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
