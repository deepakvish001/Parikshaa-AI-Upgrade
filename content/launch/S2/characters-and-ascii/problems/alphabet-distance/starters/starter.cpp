#include <bits/stdc++.h>
using namespace std;

// Return how many stops forward the bus goes from stop a to stop b (0 to 25), going round after z.
int forwardDistance(char a, char b) {
    // TODO: your code here
    return 0;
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
