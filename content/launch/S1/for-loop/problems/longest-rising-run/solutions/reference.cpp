#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                         // viz: read
    int prev = -1;                                    // lower than every allowed count
    int run = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;                                     // viz: take
        if (x > prev) {
            run += 1;                                 // viz: grow
        } else {
            run = 1;                                  // viz: reset
        }
        if (run > best) {
            best = run;                               // viz: best
        }
        prev = x;
    }
    cout << best << "\n";                             // viz: print
    return 0;
}
