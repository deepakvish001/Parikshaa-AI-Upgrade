#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int i = n;
    // "stop at 1" written as i > 1: the round for 1 never runs, so 1 is never printed
    while (i > 1) {
        cout << i << "\n";
        i--;
    }
    cout << "LIFTOFF\n";
    return 0;
}
