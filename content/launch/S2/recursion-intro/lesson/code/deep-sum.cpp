#include <bits/stdc++.h>
using namespace std;

long long sumTo(int n) {
    if (n == 0) return 0;
    return n + sumTo(n - 1);         // n frames on the stack at the deepest point
}

int main() {
    cout << "sum to 100 = " << sumTo(100) << '\n';
    cout << "sum to 10000 = " << sumTo(10000) << '\n';
    return 0;
}
