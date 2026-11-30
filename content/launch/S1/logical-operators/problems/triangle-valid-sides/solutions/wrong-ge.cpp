#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    if (a + b >= c && a + c >= b && b + c >= a) {   // >= lets a flat line like 2 3 5 pass
        cout << "YES\n";
    } else {
        cout << "NO\n";
    }
    return 0;
}
