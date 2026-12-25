#include <bits/stdc++.h>
using namespace std;

// log is the register, one 'I' or 'O' for each line.
int missingLines(const string& log) {
    int added = 0;
    bool inside = true;
    for (char ch : log) {
        if ((ch == 'I') == inside) added++;  // viz: gap
        inside = ch == 'I';  // viz: move
    }
    if (!inside) added++;
    return added;
}

int main() {
    string log;
    cin >> log;
    cout << missingLines(log) << '\n';
    return 0;
}
