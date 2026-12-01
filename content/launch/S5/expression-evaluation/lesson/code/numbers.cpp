#include <bits/stdc++.h>
using namespace std;

// Number details that decide whether a calculator gives the right answer.
int main() {
    // 1. int holds up to 2147483647. Multiply in long long, not in int.
    int a = 50000, b = 70000;
    long long good = (long long)a * b;  // widen BEFORE multiplying
    cout << "int max: " << INT_MAX << "\n";
    cout << "50000 * 70000 in 64 bits: " << good << "\n";

    // 2. Division and % round toward zero, in C++ and in Java alike.
    cout << "-7 / 2 = " << -7 / 2 << ", -7 % 2 = " << -7 % 2 << "\n";
    cout << "7 / -2 = " << 7 / -2 << ", 7 % -2 = " << 7 % -2 << "\n";
    long long x = -7, y = 2;
    long long fl = x / y - ((x % y != 0) && ((x < 0) != (y < 0)));  // floor division by hand
    cout << "floor(-7 / 2) = " << fl << "\n";

    // 3. Read a long number digit by digit. Cast to unsigned char before isdigit.
    string s = "9007199254740993";
    long long v = 0;
    for (char c : s)
        if (isdigit((unsigned char)c)) v = v * 10 + (c - '0');
    cout << "parsed " << s << " -> " << v << "\n";
    cout << "same with the library parser: " << stoll(s) << "\n";
    cout << "as a double: " << fixed << setprecision(0) << (double)v << "\n";
}
