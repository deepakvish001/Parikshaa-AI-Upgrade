#include <bits/stdc++.h>
using namespace std;

struct LockerPlanner {
    priority_queue<int> low;
    priority_queue<int, vector<int>, greater<int>> high;
    long long lowSum = 0, highSum = 0;
    pair<int, long long> add(int x) {
        if (!low.empty() && x > low.top()) {
            high.push(x);
            highSum += x;
        } else {
            low.push(x);
            lowSum += x;
        }
        if (low.size() > high.size() + 1) {
            int v = low.top();
            low.pop();
            high.push(v);
            lowSum -= v;
            highSum += v;
        } else if (high.size() > low.size()) {
            int v = high.top();
            high.pop();
            low.push(v);
            highSum -= v;
            lowSum += v;
        }
        int spot = low.top();
        long long total = (long long)spot * (long long)low.size() - lowSum + highSum - (long long)spot * (long long)high.size();
        return {spot, total};  // viz: add
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    LockerPlanner planner;
    while (q--) {
        int x;
        cin >> x;
        auto [spot, total] = planner.add(x);
        cout << spot << ' ' << total << '\n';
    }
    return 0;
}
