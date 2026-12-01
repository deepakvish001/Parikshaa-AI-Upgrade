#include <bits/stdc++.h>
using namespace std;

// How many digits does n have? (n >= 0; 0 has 1 digit)
int countDigits(long long n) {
    if (n < 10) return 1;
    return 1 + countDigits(n / 10);
}

int main() {
    long long n;
    cin >> n;
    cout << countDigits(n) << '\n';
    return 0;
}
