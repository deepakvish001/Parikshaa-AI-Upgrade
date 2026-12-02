#include <bits/stdc++.h>
using namespace std;

// Mistake: multiplies by a, b times. Correct, but b can be 10^18: far too many steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long a, b;
        int k;
        cin >> a >> b >> k;
        long long m = 1;
        for (int i = 0; i < k; i++) m *= 10;
        long long base = a % m, result = 1 % m;
        for (long long i = 0; i < b; i++) result = result * base % m;
        string s = to_string(result);
        cout << string(k - s.size(), '0') << s << "\n";
    }
    return 0;
}
