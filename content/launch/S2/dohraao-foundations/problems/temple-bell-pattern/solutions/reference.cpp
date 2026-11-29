#include <bits/stdc++.h>
using namespace std;

void ring(int k, string &line) {
    // Base case: bell 1 is where the priest turns, so it rings only once.
    if (k == 1) {
        line += "1";  // viz: turn
        return;
    }
    line += to_string(k) + " ";  // viz: down
    // Leap of faith: ring(k - 1, line) does the whole walk below bell k.
    ring(k - 1, line);
    line += " " + to_string(k);  // viz: up
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        string line;  // a fresh line for every test
        ring(n, line);
        out += line;
        out += '\n';
    }
    cout << out;
    return 0;
}
