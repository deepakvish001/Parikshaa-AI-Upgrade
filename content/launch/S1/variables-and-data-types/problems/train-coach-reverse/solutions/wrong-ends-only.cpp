#include <iostream>
using namespace std;

int main() {
    int a, b, c, d;
    cin >> a >> b >> c >> d;
    int temp = a;
    a = d;
    d = temp;      // the middle 2 coaches are never swapped
    cout << a << " " << b << " " << c << " " << d << "\n";
    return 0;
}
