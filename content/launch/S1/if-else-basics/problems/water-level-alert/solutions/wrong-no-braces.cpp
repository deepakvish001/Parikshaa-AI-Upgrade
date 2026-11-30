#include <iostream>
#include <string>
using namespace std;

int main() {
    int L, D;
    cin >> L >> D;
    string word = "SAFE";
    int gap = D - L;
    if (L > D)
        word = "ALERT";
        gap = L - D;           // no braces: only the line above belongs to the if, this one ALWAYS runs
    cout << word << "\n";
    cout << gap << "\n";
    return 0;
}
