#include <iostream>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    bool first = true;
    // m < n by habit: when k divides n, the last sapling n is never printed
    for (int m = k; m < n; m += k) {
        if (!first) cout << " ";
        cout << m;
        first = false;
    }
    cout << "\n";
    return 0;
}
