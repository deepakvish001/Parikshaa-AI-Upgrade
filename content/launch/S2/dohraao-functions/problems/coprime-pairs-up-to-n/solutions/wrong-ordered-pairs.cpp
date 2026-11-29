#include <bits/stdc++.h>
using namespace std;

long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

// Wrong: both loops go over 1..n and only skip i == j, so (2, 3) and (3, 2)
// are both counted. Every answer comes out twice too big.
long long countPairs(long long n) {
    long long count = 0;
    for (long long i = 1; i <= n; i++) {
        for (long long j = 1; j <= n; j++) {
            if (i != j && gcdOf(i, j) == 1) count++;
        }
    }
    return count;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << countPairs(n) << '\n';
    }
    return 0;
}
