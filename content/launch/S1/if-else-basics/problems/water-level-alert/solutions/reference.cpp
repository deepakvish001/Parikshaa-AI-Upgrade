#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int L, D;
    cin >> L >> D;                      // viz: read
    string word;
    int gap;
    if (L > D) {                        // viz: check
        word = "ALERT";
        gap = L - D;                    // viz: alert
    } else {
        word = "SAFE";
        gap = D - L;
    }
    cout << word << "\n";              // viz: word
    cout << gap << "\n";               // viz: gap
    return 0;
}
