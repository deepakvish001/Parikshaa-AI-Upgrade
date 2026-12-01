#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                           // viz: read
    int r = n % 2;                      // viz: rem
    string word;
    if (r == 0) {                       // viz: check
        word = "EVEN";
    } else {
        word = "ODD";                   // r is 1 or -1 here
    }
    cout << word << "\n";               // viz: print
    return 0;
}
