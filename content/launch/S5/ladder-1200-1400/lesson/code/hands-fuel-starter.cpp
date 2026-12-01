#include <bits/stdc++.h>
using namespace std;

// Fewest fuel stops. Drive as far as the tank allows. When you cannot go on,
// pretend you had stopped at the biggest pump you already passed.
// Hint: priority_queue<long long> is a max-heap by default.
int fewestStops(long long d, long long fuel, const vector<pair<long long, long long>>& pumps) {
    // TODO: your code here
    return -1;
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
