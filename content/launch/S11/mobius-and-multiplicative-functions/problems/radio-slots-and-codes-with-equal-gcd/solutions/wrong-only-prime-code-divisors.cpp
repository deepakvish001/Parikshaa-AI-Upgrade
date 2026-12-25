#include <bits/stdc++.h>
using namespace std;

long long countEchoPairs(const vector<int>& codes) {
    int n = codes.size();
    const int TOP = 100001;
    vector<int> mu(TOP, 0), count_(TOP, 0);
    vector<vector<int>> divisors(TOP);
    mu[1] = 1;
    for (int d = 1; d < TOP; d++) {
        for (int x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
        if (mu[d])
            for (int x = d; x < TOP; x += d) divisors[x].push_back(d);
    }
    long long total = 0;
    vector<int> group;
    for (int g = 1; g <= n; g++) {
        int limit = n / g;
        vector<int> value(limit + 1, 0);
        int members = 0;
        for (int k = 1; k <= limit; k++)
            if (codes[k * g - 1] % g == 0) value[k] = codes[k * g - 1] / g, members++;
        if (members < 2) continue;
        for (int d = 1; d <= limit; d++) {
            if (!mu[d]) continue;
            group.clear();
            for (int k = d; k <= limit; k += d)
                if (value[k]) group.push_back(value[k]);
            if (group.size() < 2) continue;
            long long pairs = 0;
            for (int v : group)
                for (int e : divisors[v]) {
                    bool prime = e > 1;
                    for (int q = 2; q * q <= e; q++)
                        if (e % q == 0) prime = false;
                    if (e == 1 || prime) pairs += (long long)mu[e] * count_[e];
                    count_[e]++;  // viz: put
                }
            total += mu[d] * pairs;
            for (int v : group)
                for (int e : divisors[v]) count_[e] = 0;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> codes(n);
    for (int& x : codes) cin >> x;
    cout << countEchoPairs(codes) << '\n';
    return 0;
}
