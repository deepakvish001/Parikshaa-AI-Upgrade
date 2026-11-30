#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int y;
    cin >> y;                                       // viz: read
    int r4 = y % 4, r100 = y % 100, r400 = y % 400; // viz: rems
    string word;
    if ((r4 == 0 && r100 != 0) || r400 == 0) {      // viz: check
        word = "LEAP";                              // viz: leap
    } else {
        word = "NOT LEAP";
    }
    cout << word << "\n";                           // viz: print
    return 0;
}
