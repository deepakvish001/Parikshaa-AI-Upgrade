#include <bits/stdc++.h>
using namespace std;

long long meetingPairs(const vector<int>& a, const vector<int>& b) {
    int top = *max_element(a.begin(), a.end());
    vector<int> mu(top + 1, 0), seen(top + 1, 0);
    mu[1] = 1;
    vector<vector<int>> divisors(top + 1), withPeriod(top + 1);
    for (int g = 1; g <= top; g++) {
        for (int d = 2 * g; d <= top; d += g) mu[d] -= mu[g];
        for (int d = g; d <= top; d += g) divisors[d].push_back(g);
    }
    set<pair<int, int>> distinct;
    for (size_t i = 0; i < a.size(); i++) distinct.insert({a[i], b[i]});
    for (auto [period, first] : distinct) withPeriod[period].push_back(first);
    long long total = 0;
    vector<int> group;
    for (int d = 1; d <= top; d++) {
        group.clear();
        for (int m = d; m <= top; m += d) group.insert(group.end(), withPeriod[m].begin(), withPeriod[m].end());
        if (group.size() < 2) continue;
        for (int g : divisors[d]) {
            int sign = mu[d / g];
            if (sign == 0) continue;
            long long pairs = 0;
            for (int first : group) pairs += seen[first % g]++;
            for (int first : group) seen[first % g] = 0;
            total += sign * pairs;  // viz: add
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << meetingPairs(a, b) << '\n';
    return 0;
}
