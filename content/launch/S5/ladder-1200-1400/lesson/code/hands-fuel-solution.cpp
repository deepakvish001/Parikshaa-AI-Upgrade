#include <bits/stdc++.h>
using namespace std;

// Fewest fuel stops. Drive as far as the tank allows. When you cannot go on,
// pretend you had stopped at the biggest pump you already passed.
int fewestStops(long long d, long long fuel, const vector<pair<long long, long long>>& pumps) {
    priority_queue<long long> passed;          // max-heap by default: the biggest pump on top
    int stops = 0;
    size_t i = 0;
    long long reach = fuel;                    // the farthest point we can reach now
    while (reach < d) {
        while (i < pumps.size() && pumps[i].first <= reach) {
            passed.push(pumps[i].second);
            i++;
        }
        if (passed.empty()) return -1;         // check empty() before top()
        reach += passed.top();
        passed.pop();
        stops++;
    }
    return stops;
}

int main() {
    long long d, fuel;
    int n;
    cin >> d >> fuel >> n;
    vector<pair<long long, long long>> pumps(n);
    for (auto& p : pumps) cin >> p.first >> p.second;
    cout << fewestStops(d, fuel, pumps) << "\n";
    return 0;
}
