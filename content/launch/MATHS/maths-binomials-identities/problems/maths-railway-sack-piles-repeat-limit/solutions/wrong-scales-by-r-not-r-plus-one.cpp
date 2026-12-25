#include <bits/stdc++.h>
using namespace std;

// q[i] is {n, r}. Return one answer for each, modulo 1000000007.
vector<long long> sackPiles(const vector<pair<int, int>>& q) {
    const long long mod = 1000000007;
    int top = 0;
    for (auto& p : q) top = std::max(top, p.first);
    vector<pair<long long, int>> jumps;
    for (long long k = 1; k * (3 * k - 1) / 2 <= top; k++) {
        int sign = k % 2 == 0 ? 1 : -1;
        jumps.push_back({k * (3 * k - 1) / 2, sign});
        jumps.push_back({k * (3 * k + 1) / 2, sign});
    }
    vector<long long> part(top + 1, 0);
    part[0] = 1;
    for (int i = 1; i <= top; i++) {
        long long total = 0;
        for (auto& j : jumps) {
            if (j.first > i) break;
            total -= j.second * part[i - j.first];
        }
        part[i] = (total % mod + mod) % mod;
    }
    vector<long long> answers;
    for (auto& p : q) {
        int n = p.first;
        long long total = part[n];
        for (auto& j : jumps) {
            long long cut = j.first * (p.second + 0LL);
            if (cut > n) break;
            total += j.second * part[n - cut];  // viz: jump
        }
        answers.push_back((total % mod + mod) % mod);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<pair<int, int>> q(t);
    for (auto& p : q) cin >> p.first >> p.second;
    for (long long a : sackPiles(q)) cout << a << '\n';
    return 0;
}
