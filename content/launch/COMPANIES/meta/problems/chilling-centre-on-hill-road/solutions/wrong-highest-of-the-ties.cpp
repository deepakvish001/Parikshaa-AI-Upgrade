#include <bits/stdc++.h>
using namespace std;

// farms holds {x, w} in joining order. Return the best point after each farm, and the sum of all the daily costs.
pair<vector<long long>, long long> centreReport(long long a, long long b, const vector<pair<long long, long long>>& farms) {
    typedef pair<long long, long long> Farm;
    priority_queue<Farm> low;
    priority_queue<Farm, vector<Farm>, greater<Farm>> high;
    long long lowCans = 0, lowSum = 0, highCans = 0, highSum = 0;
    vector<long long> result;
    long long total = 0;
    for (auto& farm : farms) {
        long long x = farm.first, w = farm.second;
        if (!low.empty() && x <= low.top().first) {
            low.push(farm);  // viz: join
            lowCans += w;
            lowSum += x * w;
        } else {
            high.push(farm);  // viz: join
            highCans += w;
            highSum += x * w;
        }
        long long needCans = b * (lowCans + highCans);
        while ((a + b) * lowCans <= needCans && !high.empty()) {
            Farm f = high.top();
            high.pop();
            low.push(f);  // viz: down
            lowCans += f.second;
            lowSum += f.first * f.second;
            highCans -= f.second;
            highSum -= f.first * f.second;
        }
        while ((a + b) * (lowCans - low.top().second) > needCans) {
            Farm f = low.top();
            low.pop();
            high.push(f);  // viz: up
            lowCans -= f.second;
            lowSum -= f.first * f.second;
            highCans += f.second;
            highSum += f.first * f.second;
        }
        long long p = low.top().first;
        long long cost = a * (p * lowCans - lowSum) + b * (highSum - p * highCans);
        total += cost;
        result.push_back(p);  // viz: report
    }
    return {result, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    long long a, b;
    cin >> q >> a >> b;
    vector<pair<long long, long long>> farms(q);
    for (auto& f : farms) cin >> f.first >> f.second;
    auto report = centreReport(a, b, farms);
    for (long long p : report.first) cout << p << '\n';
    cout << report.second << '\n';
    return 0;
}
