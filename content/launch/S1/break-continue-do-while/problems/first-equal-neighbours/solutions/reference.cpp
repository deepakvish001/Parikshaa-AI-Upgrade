#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int prev;
    cin >> prev;                                     // viz: read
    int ans = -1;
    for (int i = 2; i <= n; i++) {
        int x;
        cin >> x;
        if (x == prev) {                             // viz: test
            ans = i;                                 // viz: found
            break;
        }
        prev = x;                                    // viz: next
    }
    if (ans == -1) cout << "NONE\n"; else cout << ans << "\n";   // viz: print
    return 0;
}
