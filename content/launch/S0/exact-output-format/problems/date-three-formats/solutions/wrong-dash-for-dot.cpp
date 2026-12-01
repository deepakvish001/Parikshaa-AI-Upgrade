#include <iostream>
using namespace std;

int main() {
    int d, m, y;
    cin >> d >> m >> y;
    cout << d << "/" << m << "/" << y << "\n";
    cout << d << "-" << m << "-" << y << "\n";
    cout << d << "-" << m << "-" << y << "\n";   // line 2 was copied and the dash was never changed to a dot
    return 0;
}
