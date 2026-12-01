#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int rounded = n / 100 * 100;     // only cuts: 2750 becomes 2700 instead of 2800
    cout << rounded << "\n";
    return 0;
}
