#include <iostream>
using namespace std;

int main() {
    int o, t;
    cin >> o >> t;
    int p = o / t * 100;     // o / t is cut to 0 (or 1 for full marks) before the * 100
    cout << p << "\n";
    return 0;
}
