#include <bits/stdc++.h>
using namespace std;

long long countDescents(int n) {
    const long long mod = 1000000007;
    vector<long long> one(n + 1, 0), two(n + 1, 0), three(n + 1, 0);
    long long total = 0;
    for (int h = 1; h <= n; h++) {
        one[h] = h == 1 ? 1 : (two[h - 1] + three[h - 1]) % mod;
        if (h >= 2) two[h] = h == 2 ? 1 : (one[h - 2] + three[h - 2]) % mod;
        if (h >= 3) three[h] = h == 3 ? 1 : (one[h - 3] + two[h - 3]) % mod;
        total = (one[h] + two[h] + three[h]) % mod;  // viz: height
    }
    return total;
}

int main() {
    int n;
    cin >> n;
    cout << countDescents(n) << '\n';
    return 0;
}
