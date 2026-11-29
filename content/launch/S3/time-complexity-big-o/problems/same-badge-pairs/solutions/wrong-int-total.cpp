#include <bits/stdc++.h>
using namespace std;

// Bug: the total and the product f * (f - 1) are int.
// Once one badge repeats 46342 times, or the total passes 2^31 - 1, the value wraps.
static int f[1000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        f[x]++;
    }
    int pairs = 0;
    for (int v = 1; v <= 1000000; v++) pairs += f[v] * (f[v] - 1) / 2;
    cout << pairs << "\n";
    return 0;
}
