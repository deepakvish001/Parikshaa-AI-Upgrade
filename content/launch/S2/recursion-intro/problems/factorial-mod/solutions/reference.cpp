#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long factMod(long long n) {
    // Base case: 0! = 1! = 1.
    if (n <= 1) {
        return 1;  // viz: base
    }
    // Leap of faith: factMod(n - 1) is (n - 1)! mod MOD. Multiply by n, then take % again.
    // rest < MOD and n <= 5000, so n * rest < 5.1e12 fits easily in long long.
    long long rest = factMod(n - 1);  // viz: back
    return n * rest % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        long long answer = factMod(n);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
