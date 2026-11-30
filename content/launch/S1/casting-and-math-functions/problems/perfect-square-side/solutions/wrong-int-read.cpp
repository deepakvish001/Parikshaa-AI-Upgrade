#include <iostream>
#include <cmath>
using namespace std;

int main() {
    int a;                      // too small: an area above 2147483647 does not fit
    cin >> a;
    int side = (int) sqrt(a);
    cout << side << "\n";
    return 0;
}
