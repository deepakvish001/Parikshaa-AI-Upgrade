#include <bits/stdc++.h>
using namespace std;

// Prints ch n times, then a new line. Gives nothing back.
void printLine(int n, char ch) {
    for (int i = 0; i < n; i++) cout << ch;
    cout << '\n';
}

int main() {
    printLine(5, '*');
    printLine(3, '=');
    printLine(5, '*');
    return 0;
}
