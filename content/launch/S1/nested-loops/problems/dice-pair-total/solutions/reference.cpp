#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, s;
    cin >> a >> b >> s;                      // viz: read
    int count = 0;
    for (int x = 1; x <= a; x++) {
        for (int y = 1; y <= b; y++) {
            if (x + y == s) {
                count++;                     // viz: found
            }
        }
    }
    cout << count << "\n";                   // viz: print
    return 0;
}
