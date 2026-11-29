#include <bits/stdc++.h>
using namespace std;

// Steps forward from a to b on a circle of 26 letters; + 26 keeps the difference from going negative.
int forwardDistance(char a, char b) {
    int pa = a - 'a';
    int pb = b - 'a';
    int dist = (pb - pa + 26) % 26;  // viz: dist
    return dist;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int k = 0; k < t; k++) {
        char a, b;
        cin >> a >> b;
        out += to_string(forwardDistance(a, b));
        out += '\n';
    }
    cout << out;
    return 0;
}
