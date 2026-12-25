#include <bits/stdc++.h>
using namespace std;

static long long fromA(long long m, long long p, long long q, long long a, long long b) {
    long long x = m / (a + b) * a + std::min(m % (a + b), a);
    return std::max(std::min(x, p), m - q);
}

// Return {line, number}, for example {'A', 3}.
pair<char, long long> whoIsKth(long long p, long long q, long long a, long long b, long long k) {
    long long x = fromA(k, p, q, a, b);  // viz: count
    if (x > fromA(k - 1, p, q, a, b)) return {'A', x};
    return {'B', k - x};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p, q, a, b;
    int n;
    cin >> p >> q >> a >> b >> n;
    while (n--) {
        long long k;
        cin >> k;
        auto [line, number] = whoIsKth(p, q, a, b, k);
        cout << line << ' ' << number << '\n';
    }
    return 0;
}
