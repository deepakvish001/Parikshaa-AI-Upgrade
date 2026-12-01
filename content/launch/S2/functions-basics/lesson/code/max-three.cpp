#include <bits/stdc++.h>
using namespace std;

long long maxOfTwo(long long x, long long y) {
    if (x > y) return x;
    return y;
}

long long maxOfThree(long long a, long long b, long long c) {
    long long best = maxOfTwo(a, b);
    best = maxOfTwo(best, c);
    return best;
}

int main() {
    cout << maxOfThree(12, 45, 30) << '\n';
    cout << maxOfThree(-5, -9, -2) << '\n';
    cout << maxOfThree(8, 8, 3) << '\n';
    return 0;
}
