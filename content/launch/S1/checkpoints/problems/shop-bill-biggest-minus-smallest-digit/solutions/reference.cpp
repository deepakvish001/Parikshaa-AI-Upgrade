#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int big = 0, low = 9;
    while (n > 0) {
        int d = n % 10;  // viz: digit
        if (d > big) big = d;
        if (d < low) low = d;
        n /= 10;
    }
    cout << big - low << '\n';
    return 0;
}
