#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int low = 1000000001;
    int high = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        int p;
        cin >> p;
        if (p < low) low = p;
        if (p > high) high = p;
        if (high - low > best) {
            best = high - low;     // the high may be from a day before the low: selling before buying
        }
    }
    cout << best << "\n";
    return 0;
}
