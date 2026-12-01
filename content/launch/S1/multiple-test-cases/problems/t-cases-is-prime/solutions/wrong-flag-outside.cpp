#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    bool prime = true;            // made once, before all cases: after the first NO it stays false
    while (t--) {
        int n;
        cin >> n;
        if (n < 2) prime = false;
        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) {
                prime = false;
                break;
            }
        }
        cout << (prime ? "YES" : "NO") << "\n";
    }
    return 0;
}
