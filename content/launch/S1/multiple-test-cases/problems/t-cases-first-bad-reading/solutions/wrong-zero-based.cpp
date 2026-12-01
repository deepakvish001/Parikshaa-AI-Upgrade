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
        int pos = -1;
        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;
            if (pos == -1 && x > 1000) {
                pos = i;          // 0-based: the 2nd reading gives 1, not 2
            }
        }
        if (pos == -1) pos = 0;
        cout << pos << "\n";
    }
    return 0;
}
