#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop is right, but result is an int. 12! = 479001600 still fits,
// 13! = 6227020800 does not, so every n from 13 on prints garbage.
int factorial(int n) {
    int result = 1;
    for (int i = 2; i <= n; i++) result *= i;
    return result;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        cout << factorial(n) << '\n';
    }
    return 0;
}
