#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000001LL;   // values lie in 0..10^9
const long long P = 1000000007LL;   // the answer is taken mod P

// The storage type is a template parameter: the vector takes n * sizeof(Store) bytes.
// Every value is at most 10^9, so Store = int (4 bytes, 20 MB for 5 * 10^6 values) is enough.
// All arithmetic is done in long long: A * x reaches 10^15 and a[i] * a[j] reaches 10^18.
template <typename Store>
long long pairSum(int n, long long s, long long A, long long C) {
    vector<Store> a(n);   // sized once: no push_back growth, no second copy
    long long x = s;
    for (int i = 0; i < n; i++) {
        x = (A * x + C) % M;
        a[i] = (Store)x;   // viz: gen
    }
    long long total = 0;
    for (int i = 0, j = n - 1; i < j; i++, j--) {
        total = (total + 2 * ((long long)a[i] * a[j] % P)) % P;   // viz: pair
    }
    if (n % 2 == 1) {
        long long mid = a[n / 2];
        total = (total + mid * mid % P) % P;   // viz: middle
    }
    return total;
}

int main() {
    int n;
    long long s, A, C;
    if (scanf("%d %lld %lld %lld", &n, &s, &A, &C) != 4) return 0;
    printf("%lld\n", pairSum<int>(n, s, A, C));
    return 0;
}
