#include <iostream>
using namespace std;

int main() {
    int striker, nonStriker;
    cin >> striker >> nonStriker;
    cout << striker << " " << nonStriker << "\n";
    striker = nonStriker;       // the old striker is lost here
    nonStriker = striker;
    cout << striker << " " << nonStriker << "\n";
    striker = nonStriker;
    nonStriker = striker;
    cout << striker << " " << nonStriker << "\n";
    return 0;
}
