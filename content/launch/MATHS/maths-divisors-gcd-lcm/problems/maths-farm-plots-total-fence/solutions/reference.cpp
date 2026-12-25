#include <bits/stdc++.h>
using namespace std;

long long totalFence(long long n) {
    long long total = 0;
    for (long long a = 1; a * a <= n; a++) {
        if (n % a == 0) total += 2 * (a + n / a);  // viz: side
    }
    return total;
}

int main() {
    long long n;
    cin >> n;
    cout << totalFence(n) << '\n';
    return 0;
}
