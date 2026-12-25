#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

vector<int> typingTimes(const vector<int>& t, const vector<int>& a, const vector<pair<int, int>>& jobs) {
    int n = t.size();
    vector<long long> inverse(101, 0);
    for (int x = 1; x <= 100; x++) inverse[x] = 100 * power(x, M - 2) % M;
    long long percent = power(100, M - 2), shrink = 1;
    vector<long long> grow(n + 1, 1), total(n + 1, 0);
    for (int i = 0; i < n; i++) {
        total[i + 1] = (total[i] + t[i] * shrink) % M;  // viz: line
        grow[i + 1] = grow[i] * inverse[a[i]] % M;
        shrink = shrink * a[i] % M * percent % M;
    }
    vector<int> answers;
    for (auto [l, r] : jobs) {
        answers.push_back(grow[r] * (total[r] - total[l > 1 ? l : 0] + M) % M);  // viz: job
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> t(n), a(n);
    for (int& x : t) cin >> x;
    for (int& x : a) cin >> x;
    vector<pair<int, int>> jobs(q);
    for (auto& [l, r] : jobs) cin >> l >> r;
    for (int x : typingTimes(t, a, jobs)) cout << x << '\n';
    return 0;
}
