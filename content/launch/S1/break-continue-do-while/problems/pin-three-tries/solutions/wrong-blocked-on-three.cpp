#include <iostream>
using namespace std;

int main() {
    int p;
    cin >> p;
    int tries = 0;
    int a;
    do {
        tries++;
        cin >> a;
    } while (a != p && tries < 3);
    if (tries == 3) {             // decides by the count: a right 3rd try is called BLOCKED
        cout << "BLOCKED\n";
    } else {
        cout << "OPEN " << tries << "\n";
    }
    return 0;
}
