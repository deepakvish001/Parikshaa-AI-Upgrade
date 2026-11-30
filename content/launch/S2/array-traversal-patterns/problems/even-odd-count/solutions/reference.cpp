#include <bits/stdc++.h>
using namespace std;

// A number is even when it leaves remainder 0 after dividing by 2. This is also true for -4 and for 0.
int countEven(const vector<int>& a) {
    int even = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] % 2 == 0) {
            even++;  // viz: even
        }
    }
    return even;
}

// Odd means "not even": the remainder is not 0. Never test for == 1 (in C++ and Java, -7 % 2 is -1).
int countOdd(const vector<int>& a) {
    int odd = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] % 2 != 0) {
            odd++;  // viz: odd
        }
    }
    return odd;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << countEven(a) << ' ' << countOdd(a) << '\n';
    return 0;
}
