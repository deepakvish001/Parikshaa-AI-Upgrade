#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                         // viz: read
    int low = 1000000001;                             // higher than every allowed price
    int best = 0;
    for (int i = 0; i < n; i++) {
        int p;
        cin >> p;                                     // viz: take
        if (p - low > best) {
            best = p - low;                           // viz: profit
        }
        if (p < low) {
            low = p;                                  // viz: low
        }
    }
    cout << best << "\n";                             // viz: print
    return 0;
}
