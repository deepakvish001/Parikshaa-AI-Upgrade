#include <bits/stdc++.h>
using namespace std;

// Bug: r and c fit in an int, so they are read as int, and the area is written as
// long long area = r * c. The product is made in 32 bits first: 10^9 * 10^9 wraps,
// and only the wrapped value is widened.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int box = 0; box < q; box++) {
        int k;
        cin >> k;
        long long need = 0;
        for (int j = 0; j < k; j++) {
            int r, c;
            cin >> r >> c;
            long long area = r * c;
            need += area - 1;
        }
        out += to_string(need) + " " + to_string(need) + "\n";
    }
    cout << out;
    return 0;
}
