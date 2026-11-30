#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;                                   // viz: read
    bool found = false;
    int ra = 0, rb = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a; b <= n; b++) {
            if (a * b == t) {
                found = true;
                ra = a;
                rb = b;                              // viz: found
                break;
            }
        }
        if (found) {
            break;                                   // viz: stop
        }
    }
    if (found) {
        cout << ra << " " << rb << "\n";             // viz: print
    } else {
        cout << "NONE\n";
    }
    return 0;
}
