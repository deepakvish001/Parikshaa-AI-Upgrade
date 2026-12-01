#include <bits/stdc++.h>
using namespace std;

int main() {
    char c = 'c';
    char next = c + 1;                 // 'd'
    cout << next << '\n';
    cout << (char)('a' + 25) << '\n';  // 'z': the 26th letter
    cout << c - 'a' << '\n';           // position of 'c' in the alphabet, from 0
    char d = '7';
    int value = d - '0';               // the digit 7 as a number
    cout << value * 2 << '\n';
    return 0;
}
