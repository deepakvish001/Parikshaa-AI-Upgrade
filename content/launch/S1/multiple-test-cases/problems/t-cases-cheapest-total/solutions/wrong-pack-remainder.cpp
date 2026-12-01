#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, a, b;
        cin >> n >> a >> b;
        long long cost;
        if (b < 3 * a) {
            cost = ((n + 2) / 3) * b;   // packs for the leftover pens too: buys up to 2 extra pens
        } else {
            cost = n * a;
        }
        cout << cost << "\n";
    }
    return 0;
}
