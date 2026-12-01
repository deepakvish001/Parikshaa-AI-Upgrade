#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    bool first = true;
    for (int i = 1; i <= n; i++) {
        if (i % 3 != 0) {     // the test is turned around: it skips the chairs that should be printed
            continue;
        }
        if (!first) cout << ' ';
        cout << i;
        first = false;
    }
    cout << "\n";
    return 0;
}
