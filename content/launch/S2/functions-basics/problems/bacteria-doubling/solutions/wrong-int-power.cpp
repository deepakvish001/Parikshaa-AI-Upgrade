#include <bits/stdc++.h>
using namespace std;

// Wrong: power returns a 32-bit int. 2^31 and above do not fit, so for h >= 31
// the result overflows and the count is garbage.
int power(int base, int exp) {
    int result = 1;
    for (int i = 0; i < exp; i++) {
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
