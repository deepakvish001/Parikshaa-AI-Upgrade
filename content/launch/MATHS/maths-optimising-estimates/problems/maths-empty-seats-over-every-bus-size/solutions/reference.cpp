#include <bits/stdc++.h>
using namespace std;

long long emptySeats(long long n, long long a, long long b) {
    long long m = n - 1, total = 0, k = a;
    while (k <= b) {
        long long q = m / k;
        long long end = q == 0 ? b : std::min(b, m / q);
        long long first = (q + 1) * k - n;
        long long last = (q + 1) * end - n;
        total += (first + last) * (end - k + 1) / 2;  // viz: block
        k = end + 1;
    }
    return total;
}

int main() {
    long long n, a, b;
    cin >> n >> a >> b;
    cout << emptySeats(n, a, b) << '\n';
    return 0;
}
