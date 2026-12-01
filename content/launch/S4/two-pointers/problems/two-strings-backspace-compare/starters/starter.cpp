#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;   // Ravi's keys, Meena's keys
        cin >> a >> b;
        bool equal = false;
        // TODO: decide whether a and b leave the same final text
        out += equal ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
