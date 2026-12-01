#include <iostream>
using namespace std;

int main() {
    int m;
    cin >> m;
    // the ladder starts from the lowest line: m >= 33 is true for 95 too, so the higher rungs never run
    if (m >= 33) {
        cout << "D\n";
    } else if (m >= 60) {
        cout << "C\n";
    } else if (m >= 75) {
        cout << "B\n";
    } else if (m >= 90) {
        cout << "A\n";
    } else {
        cout << "F\n";
    }
    return 0;
}
