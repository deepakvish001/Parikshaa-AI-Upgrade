#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;
    long long total = 0;
    long long count = 0;
    cin >> x;                                 // viz: first
    long long lo = x, hi = x;
    while (x != 1000001) {
        total += x;
        count++;
        if (x < lo) lo = x;
        if (x > hi) hi = x;                   // viz: update
        cin >> x;                             // viz: next
    }
    double avg = (double) total / count;
    cout << lo << " " << hi << " " << fixed << setprecision(2) << avg << "\n";   // viz: print
    return 0;
}
