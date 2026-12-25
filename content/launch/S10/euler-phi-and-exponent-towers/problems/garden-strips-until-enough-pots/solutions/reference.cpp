#include <bits/stdc++.h>
using namespace std;

// Return one K for each value in pots.
vector<long long> plotsNeeded(long long n, const vector<long long>& pots) {
    vector<long long> ds = {1}, phis = {1};
    long long rest = n;
    for (long long p = 2; rest > 1; p++) {
        if (p * p > rest) p = rest;
        if (rest % p != 0) continue;
        size_t old = ds.size();
        long long power = 1, weight = p - 1;
        while (rest % p == 0) {
            rest /= p;
            power *= p;
            for (size_t i = 0; i < old; i++) {
                ds.push_back(ds[i] * power);
                phis.push_back(phis[i] * weight);
            }
            weight *= p;
        }
    }
    vector<long long> answer;
    for (long long s : pots) {
        long long lo = 1, hi = s;
        while (lo < hi) {
            long long mid = (lo + hi) / 2;  // viz: try
            long long total = 0;
            for (size_t i = 0; i < ds.size() && total < s; i++) total += phis[i] * (mid / ds[i]);
            if (total >= s) hi = mid;
            else lo = mid + 1;
        }
        answer.push_back(lo);
    }
    return answer;
}

int main() {
    long long n;
    int q;
    cin >> n >> q;
    vector<long long> pots(q);
    for (auto& s : pots) cin >> s;
    for (long long k : plotsNeeded(n, pots)) cout << k << '\n';
    return 0;
}
