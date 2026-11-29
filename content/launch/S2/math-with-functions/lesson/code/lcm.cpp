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

// Divide first, then multiply, so the middle value never gets bigger than the answer.
long long lcmOf(long long a, long long b) {
    return a / gcdOf(a, b) * b;
}

int main() {
    cout << lcmOf(4, 6) << '\n';
    cout << lcmOf(7, 5) << '\n';
    cout << lcmOf(1000000000, 999999999) << '\n';
    return 0;
}
