#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                // viz: read
    bool first = true;
    for (int i = 1; i <= n; i++) {
        if (i % 3 == 0) {
            continue;                        // viz: skip
        }
        if (!first) cout << ' ';
        cout << i;                           // viz: keep
        first = false;
    }
    cout << "\n";                            // viz: print
    return 0;
}
