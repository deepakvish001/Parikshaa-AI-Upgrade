#include <bits/stdc++.h>
using namespace std;

// Wrong: uses m / 60 for the minutes too, so 65 prints "1:01" instead of "1:05".
void printTime(int m) {
    int hours = m / 60;
    int minutes = m / 60;
    if (minutes < 10) cout << hours << ":0" << minutes << '\n';
    else cout << hours << ':' << minutes << '\n';
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int m;
        cin >> m;
        printTime(m);
    }
    return 0;
}
