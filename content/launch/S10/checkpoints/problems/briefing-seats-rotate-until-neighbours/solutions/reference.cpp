#include <bits/stdc++.h>
using namespace std;

static vector<int> loopOf(const vector<int>& p, int start) {
    vector<int> seats = {start};
    for (int x = p[start]; x != start; x = p[x]) seats.push_back(x);  // viz: walk
    return seats;
}
static long long inverseOf(long long a, long long m) {
    long long r0 = m, r1 = a % m, s0 = 0, s1 = 1;
    while (r1) {
        long long q = r0 / r1;
        r0 -= q * r1; swap(r0, r1);
        s0 -= q * s1; swap(s0, s1);
    }
    return (s0 % m + m) % m;
}
// p[i] for i = 1..n is the seat after seat i. Return the whistles or -1.
long long firstWhistle(const vector<int>& p, int a, int b) {
    int n = p.size() - 1;
    vector<int> first = loopOf(p, a);
    int size1 = first.size();
    for (int gap = 0; gap < size1; gap++) {
        if (first[gap] != b) continue;
        for (int t = 0; t < size1; t++)
            if (abs(first[t] - first[(t + gap) % size1]) == 1) return t;
        return -1;
    }
    vector<int> second = loopOf(p, b);
    int size2 = second.size();
    vector<int> where(n + 2, -1);
    for (int i = 0; i < size2; i++) where[second[i]] = i;
    long long g = __gcd(size1, size2), mod = size2 / g;
    long long inverse = inverseOf(size1 / g, mod);
    long long best = -1;
    for (int u = 0; u < size1; u++) {
        for (int y : {first[u] - 1, first[u] + 1}) {
            if (where[y] >= 0) {  // viz: near
                long long diff = where[y] - u;
                if (diff % g == 0) {
                    long long k = ((diff / g % mod + mod) % mod) * inverse % mod;
                    long long t = u + size1 * k;
                    if (best < 0 || t < best) best = t;
                }
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    vector<int> p(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> p[i];
    cout << firstWhistle(p, a, b) << '\n';
    return 0;
}
