#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int x, lo, hi;
    cin >> x >> lo >> hi;               // viz: read
    string word;
    if (lo <= x && x <= hi) {           // viz: check
        word = "INSIDE";                // viz: inside
    } else {
        word = "OUTSIDE";
    }
    cout << word << "\n";               // viz: print
    return 0;
}
