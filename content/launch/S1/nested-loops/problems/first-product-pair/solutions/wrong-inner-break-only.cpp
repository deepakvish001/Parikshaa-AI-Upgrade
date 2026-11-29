#include <iostream>
using namespace std;

int main() {
    int n, t;
    cin >> n >> t;
    bool found = false;
    int ra = 0, rb = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a; b <= n; b++) {
            if (a * b == t) {
                found = true;
                ra = a;
                rb = b;
                break;                 // leaves only the b loop: the a loop goes on
            }
        }
    }                                  // no check of found here, so a later pair overwrites ra and rb
    if (found) {
        cout << ra << " " << rb << "\n";
    } else {
        cout << "NONE\n";
    }
    return 0;
}
