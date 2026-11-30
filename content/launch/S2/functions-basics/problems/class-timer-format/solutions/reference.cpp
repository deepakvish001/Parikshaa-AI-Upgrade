#include <bits/stdc++.h>
using namespace std;

// A void function: it prints one line and returns nothing.
void printTime(int m) {
    int hours = m / 60;    // viz: hours
    int minutes = m % 60;  // viz: minutes
    if (minutes < 10) {
        cout << hours << ":0" << minutes << '\n';  // viz: print-pad
    } else {
        cout << hours << ':' << minutes << '\n';   // viz: print
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int m;
        cin >> m;
        printTime(m);
    }
    return 0;
}
