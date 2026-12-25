#include <bits/stdc++.h>
using namespace std;

static vector<long long> remainders(const vector<int>& power, int from, int to, long long m) {
    vector<long long> sums(1, 0);
    for (int i = from; i < to; i++) {
        size_t size = sums.size();
        for (size_t j = 0; j < size; j++) sums.push_back((sums[j] + power[i]) % m);  // viz: rod
    }
    return sums;
}

// Return the largest value of (sum of a chosen set) modulo m.
long long bestReading(const vector<int>& power, long long m) {
    int n = power.size();
    vector<long long> first = remainders(power, 0, n / 2, m);
    vector<long long> second = remainders(power, n / 2, n, m);
    sort(second.begin(), second.end());
    long long best = 0;
    for (long long a : first) {
        auto at = lower_bound(second.begin(), second.end(), m - a);
        --at;
        if (max(a, *at) > best) best = max(a, *at);
    }
    return best;
}

int main() {
    int n;
    long long m;
    cin >> n >> m;
    vector<int> power(n);
    for (int& x : power) cin >> x;
    cout << bestReading(power, m) << '\n';
    return 0;
}
