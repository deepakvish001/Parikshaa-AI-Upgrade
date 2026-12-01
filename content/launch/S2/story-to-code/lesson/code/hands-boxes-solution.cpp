#include <bits/stdc++.h>
using namespace std;

// n students get k chocolates each; a box holds b. How many boxes? Round up.
long long boxesNeeded(long long n, long long k, long long b) {
    long long total = n * k;
    return (total + b - 1) / b;
}

int main() {
    long long n, k, b;
    cin >> n >> k >> b;
    cout << boxesNeeded(n, k, b) << '\n';
    return 0;
}
