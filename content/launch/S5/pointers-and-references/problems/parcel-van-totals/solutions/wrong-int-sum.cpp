#include <bits/stdc++.h>
using namespace std;

// Wrong: the total is an int. A train of three 10^9-gram vans already weighs 3 * 10^9 grams,
// more than 2147483647, so the sum overflows and prints a wrong (often negative) number.
int main() {
    int n, k;
    cin >> n >> k;
    vector<int> w(n + 1), nxt(n + 1);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    for (int q = 0; q < k; q++) {
        int h;
        cin >> h;
        int count = 0, total = 0;
        for (int cur = h; cur != 0; cur = nxt[cur]) {
            count++;
            total += w[cur];
        }
        cout << count << ' ' << total << '\n';
    }
    return 0;
}
