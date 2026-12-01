#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        int other = n + 1 - i;
        int last;
        if (i > other) {
            last = i;
        } else {
            last = other;
        }
        for (int j = 1; j <= last; j++) {     // viz: last
            if (j == i || j == other) {
                cout << '*';
            } else {
                cout << ' ';
            }
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
