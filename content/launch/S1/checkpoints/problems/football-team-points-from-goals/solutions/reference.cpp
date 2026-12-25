#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int points = 0;
    for (int i = 0; i < n; i++) {
        int x, y;
        cin >> x >> y;
        if (x > y) points += 3;  // viz: match
        else if (x == y) points += 1;
    }
    cout << points << '\n';
    return 0;
}
