#include <bits/stdc++.h>
using namespace std;

// 0! = 1 and 1! = 1: for n = 0 or 1 the loop never runs and result stays 1.
// 20! = 2432902008176640000 still fits in long long; 13! already does not fit in int.
long long factorial(int n) {
    long long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;  // viz: multiply
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long answer = factorial(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
