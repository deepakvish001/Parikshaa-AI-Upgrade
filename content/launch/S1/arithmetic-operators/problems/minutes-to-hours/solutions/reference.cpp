#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;                       // viz: read
    int h = t / 60;                 // viz: hours
    int m = t % 60;                 // viz: minutes
    cout << h << " " << m << "\n";  // viz: print
    return 0;
}
