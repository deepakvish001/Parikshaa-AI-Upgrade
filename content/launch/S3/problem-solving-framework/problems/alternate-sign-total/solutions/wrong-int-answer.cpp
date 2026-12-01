#include <bits/stdc++.h>
using namespace std;

// Bug: n is read as long long, but the answer is kept in an int. From n = 4294967295 on the
// answer is at least 2^31 and no longer fits: it wraps around.
int position(long long n) {
    if (n % 2 == 0) return -(n / 2);
    return (n + 1) / 2;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << position(n) << "\n";
    }
    return 0;
}
