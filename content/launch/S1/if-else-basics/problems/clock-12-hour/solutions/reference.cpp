#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, m;
    cin >> h >> m;                      // viz: read
    int h12 = h % 12;                   // viz: h12
    if (h12 == 0) {
        h12 = 12;
    }
    string part;
    if (h < 12) {
        part = "AM";
    } else {
        part = "PM";                    // viz: part
    }
    if (h12 < 10) {
        cout << "0";                    // viz: hh
    }
    cout << h12 << ":";
    if (m < 10) {
        cout << "0";                    // viz: mm
    }
    cout << m << " " << part << "\n";  // viz: print
    return 0;
}
