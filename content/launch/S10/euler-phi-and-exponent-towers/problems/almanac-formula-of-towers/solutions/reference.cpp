#include <bits/stdc++.h>
using namespace std;

static long long phiOf(long long n) {
    long long result = n;
    for (long long p = 2; p * p <= n; p++) {
        if (n % p) continue;
        result -= result / p;
        while (n % p == 0) n /= p;
    }
    if (n > 1) result -= result / n;
    return result;
}
static long long powMod(long long b, long long e, long long mod) {
    long long r = 1 % mod;
    b %= mod;
    while (e > 0) {
        if (e & 1) r = r * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    return r;
}

long long almanacValue(long long m, const vector<string>& tokens) {
    vector<long long> mods = {m};
    while (mods.back() > 1) mods.push_back(phiOf(mods.back()));
    int levels = mods.size();
    vector<int> caps;
    vector<vector<long long>> rows;
    for (const string& token : tokens) {
        int cap;
        vector<long long> row(levels);
        if (token == "+" || token == "*" || token == "^") {
            int cy = caps.back();
            caps.pop_back();
            vector<long long> ry = move(rows.back());
            rows.pop_back();
            int cx = caps.back();
            caps.pop_back();
            vector<long long> rx = move(rows.back());
            rows.pop_back();
            if (token == "+") {
                cap = cx + cy;
                for (int i = 0; i < levels; i++) row[i] = (rx[i] + ry[i]) % mods[i];
            } else if (token == "*") {
                cap = cx * cy;
                for (int i = 0; i < levels; i++) row[i] = rx[i] * ry[i] % mods[i];
            } else {
                cap = 1;
                for (int j = 0; j < cy && cx > 1 && cap < 64; j++) cap *= cx;
                for (int i = 0; i < levels; i++) {
                    if (mods[i] == 1) row[i] = 0;
                    else if (cy < 64) row[i] = powMod(rx[i], cy, mods[i]);
                    else row[i] = powMod(rx[i], ry[i + 1] + mods[i + 1], mods[i]);
                }
            }
        } else {
            long long number = stoll(token);
            cap = (int)min(number, 64LL);
            for (int i = 0; i < levels; i++) row[i] = number % mods[i];
        }
        caps.push_back(min(cap, 64));
        rows.push_back(move(row));  // viz: push
    }
    return rows[0][0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m;
    int n;
    cin >> m >> n;
    vector<string> tokens(n);
    for (auto& t : tokens) cin >> t;
    cout << almanacValue(m, tokens) << '\n';
    return 0;
}
