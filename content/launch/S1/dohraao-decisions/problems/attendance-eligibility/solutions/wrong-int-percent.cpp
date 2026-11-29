#include <iostream>
using namespace std;

int main() {
    long long a, t;
    int f;
    cin >> a >> t >> f;
    // a / t is integer division: it is 0 for any a < t, so pct is only ever 0 or 100
    long long pct = a / t * 100;
    if (pct >= 75 || (f == 1 && pct >= 60)) {
        cout << "ALLOWED\n";
    } else {
        cout << "DETAINED\n";
    }
    return 0;
}
