#include <bits/stdc++.h>
using namespace std;

// farms holds {x, w} in joining order. Return {p, cost} for each.
vector<pair<long long, long long>> centreReport(long long a, long long b, const vector<pair<long long, long long>>& farms) {
    typedef pair<long long, long long> Farm;
    priority_queue<Farm> low;
    priority_queue<Farm, vector<Farm>, greater<Farm>> high;
    long long lowCans = 0, lowSum = 0, highCans = 0, highSum = 0;
    vector<pair<long long, long long>> result;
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
        result.push_back({p, cost});  // viz: report
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    long long a, b;
    cin >> q >> a >> b;
    vector<pair<long long, long long>> farms(q);
    for (auto& f : farms) cin >> f.first >> f.second;
    for (auto& r : centreReport(a, b, farms)) cout << r.first << ' ' << r.second << '\n';
    return 0;
}
