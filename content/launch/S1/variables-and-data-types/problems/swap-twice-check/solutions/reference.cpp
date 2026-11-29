#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int striker, nonStriker;
    cin >> striker >> nonStriker;                     // viz: read
    cout << striker << " " << nonStriker << "\n";     // viz: before
    int temp = striker;
    striker = nonStriker;
    nonStriker = temp;                                // viz: swap1
    cout << striker << " " << nonStriker << "\n";     // viz: after1
    temp = striker;
    striker = nonStriker;
    nonStriker = temp;                                // viz: swap2
    cout << striker << " " << nonStriker << "\n";     // viz: after2
    return 0;
}
