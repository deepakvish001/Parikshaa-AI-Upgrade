#include <bits/stdc++.h>
using namespace std;

// Bug: r, c and size are int, so r * c * size is done in 32 bits and wraps above 2147483647.
// Storing the result in long long comes too late.
int main() {
    int t;
    cin >> t;
    const long long LIMIT = 256LL * 1024 * 1024;
    while (t--) {
        int r, c;
        string type;
        cin >> r >> c >> type;
        int size = type == "char" ? 1 : type == "int" ? 4 : 8;
        long long need = r * c * size;
        cout << need << " " << (need <= LIMIT ? "FITS" : "TOO-BIG") << "\n";
    }
    return 0;
}
