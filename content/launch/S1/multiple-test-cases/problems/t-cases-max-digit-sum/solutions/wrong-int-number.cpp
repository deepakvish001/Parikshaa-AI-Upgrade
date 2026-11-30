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
        int best = 0;
        for (int i = 0; i < n; i++) {
            int x;                // 32-bit: a number above 2147483647 cannot be read; cin fails and reads nothing more
            cin >> x;
            int s = 0;
            while (x > 0) {
                s += x % 10;
                x /= 10;
            }
            if (s > best) best = s;
        }
        cout << best << "\n";
    }
    return 0;
}
