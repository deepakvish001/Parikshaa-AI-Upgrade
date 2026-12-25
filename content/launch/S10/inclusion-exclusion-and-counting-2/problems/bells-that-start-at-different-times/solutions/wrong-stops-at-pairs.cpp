#include <bits/stdc++.h>
using namespace std;

struct Meet {
    long long first, step;
    int sign;
};

long long ringingSeconds(long long T, const vector<long long>& start, const vector<long long>& period) {
    vector<Meet> sets = {{0, 1, -1}};
    long long total = 0;
    for (size_t i = 0; i < start.size(); i++) {
        long long s = start[i], p = period[i];
        size_t before = sets.size();
        for (size_t j = 0; j < before; j++) {
            long long first = sets[j].first, step = sets[j].step;
            int sign = sets[j].sign;
            if (s > first) first += (s - first + step - 1) / step * step;
            long long tries = 0;
            while (tries < p && first <= T && (first - s) % p != 0) {
                first += step;
                tries++;
            }
            if (tries == p || first > T) continue;
            long long both = min(step / __gcd(step, p) * p, T + 1);
            total -= sign * ((T - first) / both + 1);  // viz: meet
            if (j == 0) sets.push_back({first, both, -sign});
        }
    }
    return total;
}

int main() {
    int k;
    long long T;
    cin >> k >> T;
    vector<long long> start(k), period(k);
    for (int i = 0; i < k; i++) cin >> start[i] >> period[i];
    cout << ringingSeconds(T, start, period) << '\n';
    return 0;
}
