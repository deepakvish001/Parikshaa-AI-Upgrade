#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int i = 2;                  // viz: start
    while (i <= n) {
        if (i > 2) cout << " "; // a space before every number except the first
        cout << i;              // viz: add
        i += 2;                 // viz: next
    }
    cout << "\n";               // viz: print
    return 0;
}
