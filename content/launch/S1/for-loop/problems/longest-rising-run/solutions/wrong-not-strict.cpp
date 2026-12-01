#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int prev = -1;
    int run = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x >= prev) {        // >= : an equal day keeps the run going
            run += 1;
        } else {
            run = 1;
        }
        if (run > best) {
            best = run;
        }
        prev = x;
    }
    cout << best << "\n";
    return 0;
}
