#include <bits/stdc++.h>
using namespace std;

int fewestPipes(long long a, long long b) {
    int pipes = 0;
    while (a != b) {
        if (a > b) a /= 2;
        else b /= 2;
        pipes++;
    }
    return pipes > 0 ? pipes - 1 : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long a, b;
        cin >> a >> b;
        cout << fewestPipes(a, b) << '\n';  // viz: ask
    }
    return 0;
}
