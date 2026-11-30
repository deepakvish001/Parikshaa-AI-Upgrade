#include <bits/stdc++.h>
using namespace std;

// Return the longer of a and b. If they have the same length,
// return the one that comes first in dictionary order.
string longerWord(const string& a, const string& b) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        out += longerWord(a, b);
        out += '\n';
    }
    cout << out;
    return 0;
}
