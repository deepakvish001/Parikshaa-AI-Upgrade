#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, p, s;
    cin >> c >> p >> s;                          // viz: read
    int sales = c * p;                           // viz: sales
    int closing = s + sales;                     // viz: closing
    cout << sales << " " << closing << "\n";     // viz: print
    return 0;
}
