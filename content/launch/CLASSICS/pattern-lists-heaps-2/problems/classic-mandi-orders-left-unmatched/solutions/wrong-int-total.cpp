#include <bits/stdc++.h>
using namespace std;

// kind[i] is 'B' or 'S'. Return the total kilos still waiting at the end.
long long unmatchedKilos(const string& kind, const vector<int>& price, const vector<int>& kilos) {
    typedef pair<long long, long long> P;  // key, kilos
    priority_queue<P, vector<P>, greater<P>> buy, sell;
    long long total = 0;
    for (size_t i = 0; i < kind.size(); i++) {
        long long sign = kind[i] == 'B' ? 1 : -1;
        auto& own = kind[i] == 'B' ? buy : sell;
        auto& other = kind[i] == 'B' ? sell : buy;
        long long left = kilos[i];
        while (left > 0 && !other.empty() && other.top().first <= sign * price[i]) {
            P best = other.top();
            other.pop();
            long long traded = min(left, best.second);
            left -= traded;
            total -= traded;
            if (best.second > traded) other.push({best.first, best.second - traded});
        }
        total += left;  // viz: order
        if (left > 0) own.push({-sign * price[i], left});
    }
    return (int)total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string kind(n, 'B');
    vector<int> price(n), kilos(n);
    for (int i = 0; i < n; i++) cin >> kind[i] >> price[i] >> kilos[i];
    cout << unmatchedKilos(kind, price, kilos) << '\n';
    return 0;
}
