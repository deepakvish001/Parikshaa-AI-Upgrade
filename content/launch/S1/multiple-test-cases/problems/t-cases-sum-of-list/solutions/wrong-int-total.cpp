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
        int total = 0;            // reset is right, but 32 bits: past 2147483647 it wraps around
        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;
            total += x;
        }
        cout << total << "\n";
    }
    return 0;
}
