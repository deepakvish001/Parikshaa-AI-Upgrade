#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int prev;
    cin >> prev;
    int ans = -1;
    for (int i = 2; i <= n; i++) {
        int x;
        cin >> x;
        if (x == prev) {
            ans = i;                 // no break: a later match overwrites the first one
        }
        prev = x;
    }
    if (ans == -1) cout << "NONE\n"; else cout << ans << "\n";
    return 0;
}
