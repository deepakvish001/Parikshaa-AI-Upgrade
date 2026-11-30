#include <bits/stdc++.h>
using namespace std;

// Bug: correct answers, but it checks every number from 1 to n. For n = 10^18 that is 10^18 steps.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        long long count = 0;
        for (long long x = 1; x <= n; x++) {
            if (x % 3 == 0 || x % 5 == 0) count++;
        }
        cout << count << "\n";
    }
    return 0;
}
