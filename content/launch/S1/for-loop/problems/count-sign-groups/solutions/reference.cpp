#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                              // viz: read
    int pos = 0, neg = 0, zero = 0;                        // viz: start
    for (int i = 1; i <= n; i++) {
        int x;
        cin >> x;                                          // viz: next
        if (x > 0) {
            pos++;
        } else if (x < 0) {
            neg++;
        } else {
            zero++;
        }
    }
    cout << pos << " " << neg << " " << zero << "\n";      // viz: print
    return 0;
}
