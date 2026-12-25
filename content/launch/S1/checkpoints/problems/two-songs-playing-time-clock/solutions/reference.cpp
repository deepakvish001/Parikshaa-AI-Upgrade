#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    int total = a + b;  // viz: add
    int minutes = total / 60;  // viz: min
    int seconds = total % 60;  // viz: sec
    cout << minutes << ':' << (seconds < 10 ? "0" : "") << seconds << '\n';  // viz: pad
    return 0;
}
