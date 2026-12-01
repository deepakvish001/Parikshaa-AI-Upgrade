#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int i = 1;                                                  // viz: start
    while (i <= 10) {
        cout << n << " x " << i << " = " << n * i << "\n";      // viz: line
        i++;                                                    // viz: stop
    }
    return 0;
}
