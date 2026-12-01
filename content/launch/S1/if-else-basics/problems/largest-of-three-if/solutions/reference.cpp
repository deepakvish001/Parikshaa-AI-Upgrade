#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, c;
    cin >> a >> b >> c;                     // viz: read
    int best = a;                           // viz: start
    if (b > best) {
        best = b;                           // viz: take-b
    }
    if (c > best) {                         // viz: check-c
        best = c;
    }
    cout << best << "\n";                   // viz: print
    return 0;
}
