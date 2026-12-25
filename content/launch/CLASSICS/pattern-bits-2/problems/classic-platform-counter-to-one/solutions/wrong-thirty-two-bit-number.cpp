#include <bits/stdc++.h>
using namespace std;

int fewestSteps(long long n) {
    int steps = 0;
    n = (int)n;
    while (n > 1) {
        if (n % 2 == 0) n /= 2;
        else if (n == 3 || n % 4 == 1) n -= 1;
        else n += 1;
        steps++;  // viz: press
    }
    return steps;
}

int main() {
    int t;
    cin >> t;
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;
        cout << fewestSteps(n) << (i + 1 < t ? ' ' : '\n');
    }
    return 0;
}
