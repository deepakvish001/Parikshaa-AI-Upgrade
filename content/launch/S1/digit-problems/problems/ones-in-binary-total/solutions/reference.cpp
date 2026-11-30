#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int ones = 0;                       // at most 20 x 10^6: an int is enough
    for (int i = 1; i <= n; i++) {
        int t = i;                      // viz: pick
        while (t > 0) {
            ones = ones + t % 2;        // viz: bit
            t = t / 2;
        }
    }
    cout << ones << "\n";               // viz: print
    return 0;
}
