#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int pos = 0;
    for (int i = 0; i < n; i++) {
        int r;
        cin >> r;
        if (pos + r <= 30) pos += r;  // viz: roll
    }
    cout << pos << '\n';
    return 0;
}
