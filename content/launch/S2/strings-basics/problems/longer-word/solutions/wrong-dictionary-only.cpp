#include <bits/stdc++.h>
using namespace std;

// Wrong: always picks the word that comes first in dictionary order and never looks at the
// lengths, so chai beats coffee even though coffee is longer.
string longerWord(const string& a, const string& b) {
    if (a < b) return a;
    return b;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        cout << longerWord(a, b) << '\n';
    }
    return 0;
}
