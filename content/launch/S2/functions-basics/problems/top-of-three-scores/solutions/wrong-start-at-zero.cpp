#include <bits/stdc++.h>
using namespace std;

// Wrong: starts the answer at 0, so when every score is negative it prints 0.
long long maxOfThree(long long a, long long b, long long c) {
    long long best = 0;
    if (a > best) best = a;
    if (b > best) best = b;
    if (c > best) best = c;
    return best;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b, c;
        cin >> a >> b >> c;
        cout << maxOfThree(a, b, c) << '\n';
    }
    return 0;
}
