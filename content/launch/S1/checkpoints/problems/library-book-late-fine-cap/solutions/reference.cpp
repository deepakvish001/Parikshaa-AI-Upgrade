#include <bits/stdc++.h>
using namespace std;

int main() {
    int d, p;
    cin >> d >> p;
    int late = d - 7;  // viz: a
    if (late < 0) late = 0;
    int fine = late * 3;  // viz: b
    if (fine > p) {
        fine = p;  // viz: c
    }
    cout << fine << '\n';  // viz: e
    return 0;
}
