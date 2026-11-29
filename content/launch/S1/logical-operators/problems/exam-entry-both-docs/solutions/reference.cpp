#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, p;
    cin >> a >> p;                      // viz: read
    string word;
    if (a == 1 && p == 1) {             // viz: check
        word = "ALLOWED";               // viz: allow
    } else {
        word = "NOT ALLOWED";
    }
    cout << word << "\n";               // viz: print
    return 0;
}
