#include <bits/stdc++.h>
using namespace std;

long long countDays(long long a, long long b, int p, int x) {
    vector<int> divisors, index(x + 1, -1);
    for (int d = 1; d <= x; d++)
        if (x % d == 0) index[d] = divisors.size(), divisors.push_back(d);
    int m = divisors.size();
    vector<vector<pair<int, int>>> steps(m);
    for (int i = 0; i < m; i++)
        for (int c : divisors)
            if (c <= p && divisors[i] % c == 0) steps[i].push_back({c, index[divisors[i] / c]});
    vector<vector<long long>> open(1, vector<long long>(m, 0));
    open[0][0] = 1;
    auto below = [&](long long limit) {
        vector<int> digits;
        for (; limit; limit /= p) digits.push_back(limit % p);
        while (open.size() < digits.size()) {
            vector<long long> row(m, 0);
            for (int i = 0; i < m; i++)
                for (auto [c, j] : steps[i]) row[i] += open.back()[j];
            open.push_back(row);
        }
        int need = x;
        long long total = 0;
        for (int rest = (int)digits.size() - 1; rest >= 0; rest--) {
            int digit = digits[rest];
            for (auto [c, j] : steps[index[need]])
                if (c <= digit) total += open[rest][j];
            if (need % (digit + 1)) break;  // viz: walk
            need /= digit + 1;
        }
        return total;
    };
    long long high = below(b + 1);
    return high - below(a);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        int p, x;
        cin >> a >> b >> p >> x;
        cout << countDays(a, b, p, x) << '\n';
    }
    return 0;
}
