#include <bits/stdc++.h>
using namespace std;

const long long P = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (b %= P; e; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return r;
}

// Return {hour, true value} of the changed reading, or {0, 0}. y[0] is the reading of hour 1.
pair<long long, long long> findGarbled(int d, const vector<long long>& y) {
    int order = d + 1;
    vector<long long> inverse(order + 2, 1), choose(order + 1, 1);
    for (int i = 2; i <= order; i++) inverse[i] = P - (P / i) * inverse[P % i] % P;
    for (int t = 0; t < order; t++) choose[t + 1] = choose[t] * (order - t) % P * inverse[t + 1] % P;
    auto coefficient = [&](int t) { return (order - t) % 2 == 0 ? choose[t] : P - choose[t]; };
    long long first = 0, second = 0;
    for (int t = 0; t <= order; t++) {
        first = (first + coefficient(t) * y[t]) % P;  // viz: add
        second = (second + coefficient(t) * y[t + 1]) % P;
    }
    if (first == 0 && second == 0) return {0, 0};
    long long hour = (second * (d + 3) - first + P) % P * power((second - first + P) % P, P - 2) % P;
    long long error = second;
    error = first * power(coefficient(min<long long>(hour, d + 2) - 1), P - 2) % P;
    return {hour, (y[hour - 1] - error + P) % P};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d;
    cin >> d;
    vector<long long> y(d + 3);
    for (auto& v : y) cin >> v;
    auto [hour, value] = findGarbled(d, y);
    cout << hour << ' ' << value << '\n';
    return 0;
}
