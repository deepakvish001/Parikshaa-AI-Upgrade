#include <bits/stdc++.h>
using namespace std;

long long floorSum(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (true) {
        if (a >= m) total += (n - 1) * n / 2 * (a / m), a %= m;
        if (b >= m) total += n * (b / m), b %= m;
        long long top = a * n + b;
        if (top < m) return total;
        n = top / m;
        b = top % m;
        swap(m, a);
    }
}

const vector<int>& mertens() {
    static vector<int> prefix;
    if (prefix.empty()) {
        const int L = 1000000;
        vector<int> mu(L + 1, 0);
        mu[1] = 1;
        for (int d = 1; d <= L; d++)
            for (int x = 2 * d; x <= L; x += d) mu[x] -= mu[d];
        prefix.assign(L + 1, 0);
        for (int x = 1; x <= L; x++) prefix[x] = prefix[x - 1] + mu[x];
    }
    return prefix;
}
long long countRatios(int n, long long a, long long b, long long c, long long d) {
    const vector<int>& prefix = mertens();
    long long total = 0;
    for (int g = 1; g <= n;) {
        int m = n / g;
        int last = n / m;
        long long upper = floorSum(m, d, c, c);      // viz: upper
        long long lower = floorSum(m, b, a, a - 1);  // viz: lower
        total += (long long)(prefix[g] - prefix[g - 1]) * (last - g + 1) * (upper - lower);
        g = last + 1;
    }
    return total;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long a, b, c, d;
        cin >> n >> a >> b >> c >> d;
        cout << countRatios(n, a, b, c, d) << '\n';
    }
    return 0;
}
