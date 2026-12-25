#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

void transform(vector<long long>& a) {
    for (size_t h = 1; h < a.size(); h *= 2)
        for (size_t i = 0; i < a.size(); i += 2 * h)
            for (size_t j = i; j < i + h; j++) {
                long long u = a[j], v = a[j + h];
                a[j] = (u + v) % MOD;
                a[j + h] = (u - v + MOD) % MOD;
            }
}

// Return the 2^m counts modulo 998244353.
vector<long long> stampCounts(int m, int k, const vector<int>& code) {
    // TODO: your code here
    return vector<long long>(1 << m, 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
