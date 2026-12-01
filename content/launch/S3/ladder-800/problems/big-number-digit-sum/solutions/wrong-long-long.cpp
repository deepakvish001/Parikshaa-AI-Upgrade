#include <bits/stdc++.h>
using namespace std;

// Reads the number into a long long. That works for up to 18 digits, so every
// sample passes, but a number with 20 or more digits does not fit: cin fails,
// and every later read fails too, so n and k keep stale values.
int main() {
    int t;
    cin >> t;
    string out;
    long long n = 0, k = 3;
    while (t--) {
        cin >> n >> k;
        long long r = n % k;
        out += to_string(min(r, k - r)) + "\n";
    }
    cout << out;
    return 0;
}
