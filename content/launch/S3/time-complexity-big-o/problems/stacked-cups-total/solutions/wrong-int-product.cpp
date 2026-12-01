#include <bits/stdc++.h>
using namespace std;

// Bug: n is an int, so n * (n + 1) * (n + 2) is computed in 32 bits and overflows from n = 1290,
// even though the result is stored in a long long.
int main() {
    int n;
    cin >> n;
    long long total = n * (n + 1) * (n + 2) / 6;
    cout << total << "\n";
    return 0;
}
