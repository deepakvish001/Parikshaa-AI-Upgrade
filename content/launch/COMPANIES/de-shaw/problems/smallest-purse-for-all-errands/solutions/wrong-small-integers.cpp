#include <bits/stdc++.h>
using namespace std;

long long smallestPurse(vector<long long>& need, vector<long long>& change) {
    vector<pair<long long, long long>> gain, loss;
    for (size_t i = 0; i < need.size(); i++) {
        if (change[i] >= 0) gain.push_back({need[i], change[i]});
        else loss.push_back({need[i], change[i]});
    }
    sort(gain.begin(), gain.end());
    sort(loss.begin(), loss.end(), [](const pair<long long, long long>& x, const pair<long long, long long>& y) {
        return x.first + x.second > y.first + y.second;
    });
    for (auto& j : loss) gain.push_back(j);
    int have = 0, start = 0;
    for (auto& j : gain) {
        start = max(start, (int)(j.first - have));  // viz: job
        have += j.second;
    }
    return start;
}

int main() {
    int n;
    cin >> n;
    vector<long long> need(n), change(n);
    for (int i = 0; i < n; i++) cin >> need[i] >> change[i];
    cout << smallestPurse(need, change) << endl;
}
