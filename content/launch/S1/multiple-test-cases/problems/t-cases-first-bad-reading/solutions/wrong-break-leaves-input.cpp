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
        int pos = 0;
        for (int i = 1; i <= n; i++) {
            int x;
            cin >> x;
            if (x > 1000) {
                pos = i;
                break;            // stops reading this machine: its other readings stay in the input,
            }                     // and the next machine reads them as its own n and readings
        }
        cout << pos << "\n";
    }
    return 0;
}
