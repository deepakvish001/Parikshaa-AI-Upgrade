#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    int best = 0;                 // made once, before all the rounds: a big score from an early round stays
    while (t--) {
        int n;
        cin >> n;
        for (int i = 0; i < n; i++) {
            long long x;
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
