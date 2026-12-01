#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    int best = a;
    if (b > a) {
        best = b;
    }
    if (c > a) {            // compares c with a, not with the best so far: misses b against c
        best = c;
    }
    cout << best << "\n";
    return 0;
}
