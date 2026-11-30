#include <bits/stdc++.h>
using namespace std;

// Wrong: takes the size of the gap, |b - a|, and ignores the direction,
// so from 'z' to 'a' it says 25 instead of 1.
int forwardDistance(char a, char b) {
    return std::abs((b - 'a') - (a - 'a'));
}

int main() {
    int t;
    cin >> t;
    for (int k = 0; k < t; k++) {
        char a, b;
        cin >> a >> b;
        cout << forwardDistance(a, b) << '\n';
    }
    return 0;
}
