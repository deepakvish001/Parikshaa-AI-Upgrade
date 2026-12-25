#include <bits/stdc++.h>
using namespace std;

int minSlabs(int n) {
    auto square = [](int v) {
        int r = (int)sqrt((double)v);
        return r * r == v;
    };
    if (square(n)) return 1;
    for (int s = 1; s * s <= n; s++)
        if (square(n - s * s)) return 2;
    return 3;
}

int main() {
    int n;
    cin >> n;
    cout << minSlabs(n) << '\n';
    return 0;
}
