#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                // viz: read
    int pos = -1;
    for (int day = 1; day <= n; day++) {
        int x;
        cin >> x;                            // viz: look
        if (x < 0) {
            pos = day;                       // viz: found
            break;
        }
    }
    cout << pos << "\n";                     // viz: print
    return 0;
}
