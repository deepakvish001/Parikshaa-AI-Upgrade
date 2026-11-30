#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int i = n;                  // viz: start
    while (i >= 1) {            // keep going while a number is left
        cout << i << "\n";      // viz: show
        i--;                    // viz: down
    }
    cout << "LIFTOFF\n";        // viz: lift
    return 0;
}
