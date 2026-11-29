#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop uses i <= exp, so it multiplies exp + 1 times
// and every answer is twice the real count (even for h = 0).
long long power(long long base, int exp) {
    long long result = 1;
    for (int i = 0; i <= exp; i++) {
        result *= base;
    }
    return result;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long s;
        int h;
        cin >> s >> h;
        cout << s * power(2, h) << '\n';
    }
    return 0;
}
