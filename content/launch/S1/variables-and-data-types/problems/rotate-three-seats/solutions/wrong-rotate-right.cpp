#include <iostream>
using namespace std;

int main() {
    int seat1, seat2, seat3;
    cin >> seat1 >> seat2 >> seat3;
    int temp = seat3;   // moves everyone to the RIGHT: the last judge comes to seat 1
    seat3 = seat2;
    seat2 = seat1;
    seat1 = temp;
    cout << seat1 << " " << seat2 << " " << seat3 << "\n";
    return 0;
}
