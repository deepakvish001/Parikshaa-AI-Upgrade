#include <iostream>
#include <cmath>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a;
    cin >> a;                                   // viz: read
    double root = sqrt((double) a);             // viz: root
    long long side = (long long) llround(root); // viz: round
    cout << side << "\n";                      // viz: print
    return 0;
}
