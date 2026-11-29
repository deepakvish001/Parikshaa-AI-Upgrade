#include <iostream>
using namespace std;

int main() {
    int age, f;
    cin >> age >> f;
    int fare = f;
    if (age <= 12) {           // a child of exactly 12 is NOT below 12
        fare = (f + 1) / 2;
    }
    cout << fare << "\n";
    return 0;
}
