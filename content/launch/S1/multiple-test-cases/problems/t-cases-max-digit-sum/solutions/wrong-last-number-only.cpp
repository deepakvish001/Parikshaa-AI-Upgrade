#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        int s = 0;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            s = 0;                // a fresh digit sum for each number ...
            while (x > 0) {
                s += x % 10;
                x /= 10;
            }
        }
        cout << s << "\n";        // ... but no max is kept: this is only the LAST number's digit sum
    }
    return 0;
}
