#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s, b;
    cin >> s >> b;                      // viz: read
    int lifted = s + b - 1;             // viz: lift
    int buses = lifted / b;             // viz: divide
    cout << buses << "\n";             // viz: print
    return 0;
}
