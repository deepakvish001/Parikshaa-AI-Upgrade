#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case is "n == 0, print nothing". For n > 0 the bits come out
// right, but for n = 0 the line is empty instead of "0".
void toBinary(long long n, string& bits) {
    if (n == 0) return;
    toBinary(n / 2, bits);
    bits += char('0' + n % 2);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        string bits;
        toBinary(n, bits);
        cout << bits << "\n";
    }
    return 0;
}
