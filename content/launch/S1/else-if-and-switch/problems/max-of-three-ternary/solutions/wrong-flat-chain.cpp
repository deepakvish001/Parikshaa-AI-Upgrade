#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    // read as a > b ? a : (b > c ? b : c): when a > b it returns a and never compares a with c
    int m = a > b ? a : b > c ? b : c;
    cout << m << "\n";
    return 0;
}
