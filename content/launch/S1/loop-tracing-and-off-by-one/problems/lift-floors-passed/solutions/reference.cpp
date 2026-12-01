#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                             // viz: read
    string line = "";
    if (a <= b) {
        for (int f = a; f <= b; f++) {         // going up: a, a + 1, ..., b
            if (f != a) {
                line = line + " ";
            }
            line = line + to_string(f);
        }
    } else {
        for (int f = a; f >= b; f--) {         // going down: a, a - 1, ..., b
            if (f != a) {
                line = line + " ";
            }
            line = line + to_string(f);        // viz: down
        }
    }
    cout << line << "\n";                      // viz: print
    return 0;
}
