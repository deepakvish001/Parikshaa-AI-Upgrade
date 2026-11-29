#include <bits/stdc++.h>
using namespace std;

int digitSum(const string& s) {
    int total = 0;
    for (char c : s)
        if (c >= '0' && c <= '9') total += c - '0';
    return total;
}

// Wrong: counts every character as a letter, so the digits are counted too.
int letterCount(const string& s) {
    return (int)s.size();
}

int main() {
    string s;
    cin >> s;
    cout << digitSum(s) << ' ' << letterCount(s) << '\n';
    return 0;
}
