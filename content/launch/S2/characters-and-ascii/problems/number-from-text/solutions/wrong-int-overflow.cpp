#include <bits/stdc++.h>
using namespace std;

// Wrong: builds the number in an int. Past 2^31 - 1 this overflows, which is undefined
// behaviour in C++; in practice big numbers come out wrong.
int toNumber(const string& s) {
    int n = 0;
    for (char c : s) n = n * 10 + (c - '0');
    return n;
}

int main() {
    int t;
    cin >> t;
    for (int k = 0; k < t; k++) {
        string s;
        cin >> s;
        long long n = toNumber(s);
        cout << n << ' ' << n + 1 << '\n';
    }
    return 0;
}
