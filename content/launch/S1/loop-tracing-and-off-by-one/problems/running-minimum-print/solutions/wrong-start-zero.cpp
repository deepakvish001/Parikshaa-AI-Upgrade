#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int low = 0;                         // starts at 0: if every value is positive, 0 is never replaced
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;
        if (x < low) {
            low = x;
        }
        cout << low << "\n";
    }
    return 0;
}
