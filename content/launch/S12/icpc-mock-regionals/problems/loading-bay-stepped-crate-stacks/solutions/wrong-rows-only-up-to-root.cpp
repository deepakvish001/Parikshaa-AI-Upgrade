#include <bits/stdc++.h>
using namespace std;

long long countStacks(long long n, long long d, long long m) {
    long long total = 0;
    long long k = 2;
    long long rest = n - d;
    while (rest >= 0 && rest / k >= m && k * k <= n) {
        if (rest % k == 0) total++;  // viz: rows
        rest -= d * k;
        k++;
    }
    return total;
}

int main() {
    long long n, d, m;
    cin >> n >> d >> m;
    cout << countStacks(n, d, m) << '\n';
    return 0;
}
