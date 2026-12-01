#include <bits/stdc++.h>
using namespace std;

// Wrong: these two functions are correct and use long long, but they are named gcd and lcm.
// main reads a and b as int, so lcm(a, b) is an exact match for the library's std::lcm<int, int>,
// which wins over our long long version. std::lcm works in int and overflows.
long long gcd(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

long long lcm(long long a, long long b) {
    return a / gcd(a, b) * b;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int a, b;
        cin >> a >> b;
        long long answer = lcm(a, b);
        cout << answer << '\n';
    }
    return 0;
}
