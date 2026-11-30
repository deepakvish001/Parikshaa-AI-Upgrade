#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d, h;
    cin >> d >> h;                      // viz: read
    string word;
    if (d == 6 || d == 7 || h == 1) {   // viz: check
        word = "OFF";                   // viz: off
    } else {
        word = "WORK";
    }
    cout << word << "\n";               // viz: print
    return 0;
}
