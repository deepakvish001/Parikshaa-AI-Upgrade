#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    int passed = 0;               // made once, before all the classes: it keeps counting across classes
    while (t--) {
        int n, p;
        cin >> n >> p;
        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;
            if (x >= p) {
                passed++;
            }
        }
        cout << passed << "\n";
    }
    return 0;
}
