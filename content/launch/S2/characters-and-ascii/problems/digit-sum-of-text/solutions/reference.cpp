#include <bits/stdc++.h>
using namespace std;

// The digit character c is worth c - '0', not its code.
int digitSum(const string& s) {
    int total = 0;
    for (char c : s) {
        if (c >= '0' && c <= '9') {
            int d = c - '0';
            total += d;  // viz: digit
        }
    }
    return total;
}

int letterCount(const string& s) {
    int count = 0;
    for (char c : s) {
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) {
            count++;  // viz: letter
        }
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << digitSum(s) << ' ' << letterCount(s) << '\n';
    return 0;
}
