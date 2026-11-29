#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);     // fast cin/cout
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (long long i = 1; i <= n; i++)
        cout << i * i << '\n';       // '\n', not endl: endl flushes every line
    return 0;
}
