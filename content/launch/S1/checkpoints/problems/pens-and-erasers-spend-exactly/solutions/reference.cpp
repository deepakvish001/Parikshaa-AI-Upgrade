#include <bits/stdc++.h>
using namespace std;

int main() {
    int m, p, e;
    cin >> m >> p >> e;
    int ways = 0;
    for (int pens = 0; pens <= m / p; pens++) {
        int left = m - pens * p;  // viz: try
        if (left % e == 0) ways++;
    }
    cout << ways << '\n';
    return 0;
}
