#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    bool first = true;                       // viz: start
    for (int m = k; m <= n; m += k) {        // k, 2k, 3k, ... while m <= n
        if (!first) cout << " ";
        cout << m;                           // viz: add
        first = false;
    }
    cout << "\n";                            // viz: done
    return 0;
}
