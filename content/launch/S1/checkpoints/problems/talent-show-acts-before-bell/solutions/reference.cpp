#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, T;
    cin >> n >> T;
    int used = 0, done = 0;
    for (int i = 0; i < n; i++) {
        int a;
        cin >> a;
        if (used + a > T) break;  // viz: act
        used += a;
        done++;
    }
    cout << done << '\n';
    return 0;
}
