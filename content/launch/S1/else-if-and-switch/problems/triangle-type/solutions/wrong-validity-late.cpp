#include <iostream>
using namespace std;

int main() {
    long long a, b, c;
    cin >> a >> b >> c;
    // the validity rung is asked after the equal-sides rungs, so 1 1 5 is called ISOSCELES
    if (a == b && b == c) {
        cout << "EQUILATERAL\n";
    } else if (a == b || b == c || a == c) {
        cout << "ISOSCELES\n";
    } else if (a + b <= c || a + c <= b || b + c <= a) {
        cout << "INVALID\n";
    } else {
        cout << "SCALENE\n";
    }
    return 0;
}
