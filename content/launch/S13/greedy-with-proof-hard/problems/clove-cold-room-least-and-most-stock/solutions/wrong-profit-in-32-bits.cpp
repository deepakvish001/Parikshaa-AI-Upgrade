#include <bits/stdc++.h>
using namespace std;

struct Day {
    long long a, p, b, s, lo, hi, h;
};
const long long NO_WAY = LLONG_MIN;

// Return the largest profit, or NO_WAY if it is impossible.
long long bestProfit(const vector<Day>& days) {
    long long low = 0, high = 0;  // the stock can be low..high
    int profit = 0;               // the best profit when the stock is low
    long long fee = 0;            // every step in the heaps still has to be lowered by this
    vector<long long> left;       // how many equal steps an entry has
    typedef pair<long long, int> Step;
    priority_queue<Step> large;
    priority_queue<Step, vector<Step>, greater<Step>> small;
    auto add = [&](long long step, long long many) {
        large.push({step + fee, (int)left.size()});
        small.push({step + fee, (int)left.size()});
        left.push_back(many);
    };
    for (const Day& d : days) {
        add(-d.s, d.b);
        low -= d.b;
        profit += d.b * d.s;
        add(-d.p, d.a);
        high += d.a;
        if (high < d.lo || low > d.hi) return NO_WAY;
        while (low < d.lo) {
            auto [key, i] = large.top();
            long long many = min(left[i], d.lo - low);
            left[i] -= many;
            low += many;
            profit += many * (key - fee);
            if (left[i] == 0) large.pop();
        }
        while (high > d.hi) {
            int i = small.top().second;
            long long many = min(left[i], high - d.hi);
            left[i] -= many;
            high -= many;
            if (left[i] == 0) small.pop();
        }
        fee += d.h;
        profit -= low * d.h;  // viz: night
    }
    return profit;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Day> days(n);
    for (Day& d : days) cin >> d.a >> d.p >> d.b >> d.s >> d.lo >> d.hi >> d.h;
    long long answer = bestProfit(days);
    if (answer == NO_WAY) cout << "IMPOSSIBLE\n";
    else cout << answer << '\n';
    return 0;
}
