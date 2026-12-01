#include <bits/stdc++.h>
using namespace std;

// Bug: reads k into a 32-bit int. A k above 2147483647 does not fit, so cin fails,
// k is not the real number and every k after it is lost too: the shift comes out wrong.
int main() {
    int n, m;
    cin >> n >> m;
    vector<string> line(n);
    for (auto& name : line) cin >> name;
    int shift = 0;
    for (int i = 0; i < m; i++) {
        int k;
        cin >> k;
        shift = (shift + k % n) % n;
    }
    for (int i = 0; i < n; i++) cout << line[(shift + i) % n] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
