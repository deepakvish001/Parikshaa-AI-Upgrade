#include <bits/stdc++.h>
using namespace std;

const long long P = 998244353;

long long inverseOf(long long x) {
    long long result = 1, e = P - 2;
    while (e > 0) {
        if (e & 1) result = result * x % P;
        x = x * x % P;
        e >>= 1;
    }
    return result;
}

// Scene v takes t[v] minutes; follow-up i goes from a[i] to b[i] with weight w[i]. Return {average, variance} mod P.
pair<long long, long long> shootStats(int n, const vector<long long>& t, const vector<int>& a, const vector<int>& b, const vector<int>& w) {
    vector<vector<pair<int, int>>> out(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (size_t i = 0; i < a.size(); i++) {
        out[a[i]].push_back({b[i], w[i]});
        waiting[b[i]]++;
    }
    for (int v = 1; v <= n; v++)
        if (waiting[v] == 0) order.push_back(v);
    for (size_t i = 0; i < order.size(); i++)
        for (auto& e : out[order[i]])
            if (--waiting[e.first] == 0) order.push_back(e.first);
    vector<long long> first(n + 1, 0), second(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        long long total = 0, mean = 0, square = 0;
        for (auto& e : out[v]) {
            total += e.second;
            mean = (mean + e.second * first[e.first]) % P;
            square = (square + e.second * second[e.first]) % P;
        }
        if (total) {
            long long share = inverseOf(total % P);
            mean = mean * share % P;
            square = square * share % P;
        }
        first[v] = (t[v] + mean) % P;
        second[v] = (t[v] * t[v] + 2 * t[v] * mean + square) % P;  // viz: scene
    }
    return {first[1], (second[1] - first[1] * first[1] % P + P) % P};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> t(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> t[i];
    vector<int> a(m), b(m), w(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> w[i];
    auto [mean, variance] = shootStats(n, t, a, b, w);
    cout << mean << ' ' << variance << '\n';
    return 0;
}
