#include <bits/stdc++.h>
using namespace std;

// Wrong: forgets the spaces, so every row starts at the left edge and the
// staircase leans the other way (only n = 1 looks right).
string staircase(int n) {
    string out;
    for (int i = 1; i <= n; i++) {
        out.append(i, '#');
        out += '\n';
    }
    return out;
}

int main() {
    int n;
    cin >> n;
    cout << staircase(n);
    return 0;
}
