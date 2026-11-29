#include <iostream>
using namespace std;

int main() {
    int age, f;
    cin >> age >> f;
    int fare = f;
    if (age < 12);             // this ; ends the if: the block below runs for everyone
    {
        fare = (f + 1) / 2;
    }
    cout << fare << "\n";
    return 0;
}
