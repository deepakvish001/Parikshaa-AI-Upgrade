#include <bits/stdc++.h>
using namespace std;

// Bug: tries every i from 1 to n. Correct, but up to 10^12 steps.
int main() {
    long long n;
    cin >> n;
    long long count = 0;
    for (long long i = 1; i <= n; i++) {
        if (n % i == 0) count++;
    }
    cout << count << "\n";
    return 0;
}
