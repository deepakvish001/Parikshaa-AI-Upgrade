#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int seat1, seat2, seat3;
    cin >> seat1 >> seat2 >> seat3;                                 // viz: read
    int temp = seat1;                                               // viz: save
    seat1 = seat2;                                                  // viz: shift1
    seat2 = seat3;                                                  // viz: shift2
    seat3 = temp;                                                   // viz: restore
    cout << seat1 << " " << seat2 << " " << seat3 << "\n";          // viz: print
    return 0;
}
