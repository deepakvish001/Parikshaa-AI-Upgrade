#include <bits/stdc++.h>
using namespace std;

const int P = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return r;
}

void ntt(vector<int>& a, bool back) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) swap(a[i], a[j]);
    }
    vector<int> w(n / 2 + 1);
    for (int half = 1; half < n; half *= 2) {
        long long step = power(3, (P - 1) / (2 * half));
        if (back) step = power(step, P - 2);
        w[0] = 1;
        for (int i = 1; i < half; i++) w[i] = w[i - 1] * step % P;
        for (int s = 0; s < n; s += 2 * half)
            for (int i = 0; i < half; i++) {
                int u = a[s + i], v = (long long)a[s + half + i] * w[i] % P;
                a[s + i] = u + v >= P ? u + v - P : u + v;
                a[s + half + i] = u >= v ? u - v : u - v + P;
            }
    }
}

vector<int> multiply(vector<int> a, vector<int> b) {
    if (a.empty() || b.empty()) return {};
    int out = a.size() + b.size() - 1, n = 1;
    if (a.size() <= 40 || b.size() <= 40) {
        vector<int> small(out, 0);
        for (size_t i = 0; i < a.size(); i++)
            for (size_t j = 0; j < b.size(); j++) small[i + j] = (small[i + j] + (long long)a[i] * b[j]) % P;
        return small;
    }
    while (n < out) n *= 2;
    a.resize(n);
    b.resize(n);
    ntt(a, false);
    ntt(b, false);
    long long scale = power(n, P - 2);
    for (int i = 0; i < n; i++) a[i] = (long long)a[i] * b[i] % P * scale % P;
    ntt(a, true);
    a.resize(out);
    return a;
}

pair<vector<int>, vector<int>> solveRange(const vector<vector<int>>& players, int low, int high) {
    if (high - low == 1) {
        const vector<int>& w = players[low];
        vector<int> doubled(2 * w.size() - 1, 0);
        for (size_t r = 0; r < w.size(); r++) doubled[2 * r] = w[r];
        return {w, doubled};  // viz: one
    }
    int mid = (low + high) / 2;
    auto one = solveRange(players, low, mid);
    auto two = solveRange(players, mid, high);
    vector<int> left = multiply(one.second, two.first);
    vector<int> right = multiply(one.first, two.second);
    if (left.size() < right.size()) swap(left, right);
    for (size_t i = 0; i < right.size(); i++) left[i] = (left[i] + right[i]) % P;
    return {multiply(one.first, two.first), left};  // viz: join
}

// players[i][r] is the number of ways player i scores r runs.
vector<int> captainTotals(const vector<vector<int>>& players) {
    return solveRange(players, 0, players.size()).second;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> players(n);
    for (auto& w : players) {
        int d;
        cin >> d;
        w.resize(d + 1);
        for (int& v : w) cin >> v;
    }
    vector<int> out = captainTotals(players);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
