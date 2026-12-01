#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            char letter = (char)('A' + j - 1);
            cout << letter;
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
