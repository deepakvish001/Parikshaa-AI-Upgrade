#include <bits/stdc++.h>
using namespace std;

long long factorial(int n) {
    if (n <= 1) return 1;            // base case: 0! = 1! = 1
    return n * factorial(n - 1);     // n! = n * (n - 1)!
}

int main() {
    cout << "5! = " << factorial(5) << '\n';
    cout << "20! = " << factorial(20) << '\n';
    return 0;
}
