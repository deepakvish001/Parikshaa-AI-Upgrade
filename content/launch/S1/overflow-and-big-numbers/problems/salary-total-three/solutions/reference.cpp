#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long salem, hosur, trichy;
    cin >> salem >> hosur >> trichy;                // viz: read
    long long total = salem + hosur + trichy;       // viz: add
    cout << total << "\n";                          // viz: print
    return 0;
}
