#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d, m, y;
    cin >> d >> m >> y;                              // viz: read
    cout << d << "/" << m << "/" << y << "\n";       // viz: slash
    cout << d << "-" << m << "-" << y << "\n";       // viz: dash
    cout << d << "." << m << "." << y << "\n";       // viz: dot
    return 0;
}
