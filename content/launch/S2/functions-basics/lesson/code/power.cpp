#include <bits/stdc++.h>
using namespace std;

// base to the power exp, with a loop. exp >= 0.
long long power(long long base, int exp) {
    long long result = 1;
    for (int i = 0; i < exp; i++) result *= base;
    return result;
}

int main() {
    cout << power(2, 10) << '\n';
    cout << power(3, 5) << '\n';
    cout << power(10, 0) << '\n';
    cout << power(2, 40) << '\n';
    return 0;
}
