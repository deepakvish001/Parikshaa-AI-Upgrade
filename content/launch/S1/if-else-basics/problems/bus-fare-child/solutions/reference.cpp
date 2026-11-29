#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int age, f;
    cin >> age >> f;                    // viz: read
    int fare = f;                       // viz: start
    if (age < 12) {                     // viz: check
        fare = (f + 1) / 2;             // viz: half
    }
    cout << fare << "\n";              // viz: print
    return 0;
}
