#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        int h;
        cin >> h;
        string line = h > 0 ? string(h, '#') : string("-");  // viz: bar
        cout << line << '\n';
    }
    return 0;
}
