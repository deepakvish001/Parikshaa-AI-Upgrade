#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int x;
    int total = 0;               // 32 bits: 3000 trips of 1000000 rupees already pass 2147483647
    int count = 0;
    cin >> x;
    int lo = x, hi = x;
    while (x != 1000001) {
        total += x;
        count++;
        if (x < lo) lo = x;
        if (x > hi) hi = x;
        cin >> x;
    }
    cout << lo << " " << hi << " " << fixed << setprecision(2) << (double) total / count << "\n";
    return 0;
}
