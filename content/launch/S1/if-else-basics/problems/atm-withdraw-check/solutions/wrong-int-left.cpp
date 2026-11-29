#include <iostream>
using namespace std;

int main() {
    long long b, w;
    cin >> b >> w;
    if (w <= b) {
        int left = b - w;          // the new balance can be up to 10^12, which does not fit in int
        cout << left << "\n";
    } else {
        cout << "INSUFFICIENT" << "\n";
    }
    return 0;
}
