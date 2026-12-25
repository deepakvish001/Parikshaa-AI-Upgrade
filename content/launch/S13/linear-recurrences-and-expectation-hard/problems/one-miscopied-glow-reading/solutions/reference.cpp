#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

long long predict(const vector<long long>& rule, const vector<long long>& g, int n) {
    long long sum = 0;
    for (size_t j = 0; j < rule.size(); j++) sum = (sum + rule[j] * g[n - 1 - j]) % MOD;
    return sum;
}

// Berlekamp-Massey on the first `size` readings; false if it needs more than k weights.
bool shortestRule(const vector<long long>& g, int size, int k, vector<long long>& rule) {
    vector<long long> old;
    long long oldMiss = 0;
    int oldAt = 0;
    rule.clear();
    for (int n = 0; n < size; n++) {
        long long miss = (predict(rule, g, n) - g[n] + MOD) % MOD;
        if (miss == 0) continue;
        if (rule.empty()) {
            rule.assign(n + 1, 0);
            oldAt = n;
            oldMiss = miss;
        } else {
            long long f = miss * power(oldMiss, MOD - 2) % MOD;
            vector<long long> fix(n - oldAt - 1, 0);
            fix.push_back(f);
            for (long long c : old) fix.push_back((MOD - f) * c % MOD);
            bool longer = fix.size() > rule.size();
            if (!longer) fix.resize(rule.size(), 0);
            for (size_t j = 0; j < rule.size(); j++) fix[j] = (fix[j] + rule[j]) % MOD;
            if (longer) {
                old = rule;
                oldAt = n;
                oldMiss = miss;
            }
            rule = fix;
        }
        if ((int)rule.size() > k) return false;
    }
    return true;
}

// Works if the first half is clean: writes the index of the wrong reading (-1: none) and its true value.
bool repair(vector<long long> g, int k, int& place, long long& value) {
    vector<long long> rule;
    if (!shortestRule(g, 3 * k, k, rule)) return false;
    if (!rule.empty() && rule.back() == 0) return false;
    place = -1;
    for (int n = 3 * k; n < 6 * k; n++) {
        long long expected = predict(rule, g, n);  // viz: hour
        if (expected == g[n]) continue;
        if (place >= 0) return false;
        place = n;
        value = g[n] = expected;
    }
    return true;
}

// Return {place, true value}, or {0, 0} if nothing is wrong.
pair<int, long long> findMistake(int k, vector<long long> readings) {
    int place = -1;
    long long value = 0;
    if (repair(readings, k, place, value)) return {place + 1, value};
    reverse(readings.begin(), readings.end());
    repair(readings, k, place, value);
    return {6 * k - place, value};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<long long> readings(6 * k);
    for (auto& x : readings) cin >> x;
    auto [place, value] = findMistake(k, readings);
    if (place == 0) cout << 0 << '\n';
    else cout << place << ' ' << value << '\n';
    return 0;
}
