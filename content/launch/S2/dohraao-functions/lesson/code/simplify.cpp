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

// Prints p/q in lowest terms. Nothing to return, so it is void.
void printSimplified(long long p, long long q) {
    long long g = gcdOf(p, q);
    cout << p / g << '/' << q / g << '\n';
}

int main() {
    printSimplified(84, 36);
    printSimplified(10, 4);
    printSimplified(7, 1);
    printSimplified(0, 5);
    return 0;
}
