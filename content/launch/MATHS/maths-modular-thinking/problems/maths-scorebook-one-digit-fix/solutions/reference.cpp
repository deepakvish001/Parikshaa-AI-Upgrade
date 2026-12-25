#include <bits/stdc++.h>
using namespace std;

// Return the number of fixes.
int waysToFix(const string& code) {
    int n = code.size();
    int rest = 0;
    for (int i = 0; i < n; i++) {
        int sign = (n - 1 - i) % 2 == 0 ? 1 : -1;
        rest = (rest + sign * (code[i] - '0') + 11) % 11;
    }
    int count_ = 0;
    for (int i = 0; i < n; i++) {
        int sign = (n - 1 - i) % 2 == 0 ? 1 : -1;
        int d = code[i] - '0';
        int e = ((d - sign * rest) % 11 + 11) % 11;
        if (e <= 9 && e != d && !(i == 0 && e == 0)) count_++;  // viz: place
    }
    return count_;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string code;
    cin >> code;
    cout << waysToFix(code) << '\n';
    return 0;
}
