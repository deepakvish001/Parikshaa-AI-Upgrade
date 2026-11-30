#include <bits/stdc++.h>
using namespace std;

// Wrong: uses the factorial formula in long long. 21! is bigger than
// 9.2 * 10^18, so for n > 20 the factorials overflow and the answer is garbage.
long long factorial(int n) {
    long long result = 1;
    for (int i = 2; i <= n; i++) result *= i;
    return result;
}

long long nCr(int n, int r) {
    return factorial(n) / (factorial(r) * factorial(n - r));
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n, r;
        cin >> n >> r;
        cout << nCr(n, r) << '\n';
    }
    return 0;
}
