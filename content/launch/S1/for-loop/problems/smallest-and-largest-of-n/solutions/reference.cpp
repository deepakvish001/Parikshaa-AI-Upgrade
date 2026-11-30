#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                            // viz: read
    int small;
    cin >> small;
    int big = small;                     // viz: start
    for (int i = 2; i <= n; i++) {
        int x;
        cin >> x;
        if (x < small) small = x;
        if (x > big) big = x;            // viz: update
    }
    cout << small << " " << big << "\n"; // viz: print
    return 0;
}
