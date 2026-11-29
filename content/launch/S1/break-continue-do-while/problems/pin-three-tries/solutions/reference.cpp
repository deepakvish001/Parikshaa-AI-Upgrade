#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p;
    cin >> p;                                // viz: read
    int tries = 0;
    int a;
    do {
        tries++;
        cin >> a;                            // viz: try
    } while (a != p && tries < 3);
    if (a == p) {                            // viz: decide
        cout << "OPEN " << tries << "\n";
    } else {
        cout << "BLOCKED\n";
    }
    return 0;
}
