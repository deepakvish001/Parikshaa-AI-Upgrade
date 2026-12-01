#include <bits/stdc++.h>
using namespace std;

// Bug: the fields are int. w * h is an int product, so it wraps once it passes 2^31 - 1,
// even though the result is stored in long long. 2 * (w + h) can wrap too.
struct Rect {
    int x1, y1, x2, y2;
    long long area() const { return (x2 - x1) * (y2 - y1); }
    long long perimeter() const { return 2 * ((x2 - x1) + (y2 - y1)); }
};

int main() {
    int t;
    cin >> t;
    while (t--) {
        Rect r;
        cin >> r.x1 >> r.y1 >> r.x2 >> r.y2;
        cout << r.area() << " " << r.perimeter() << "\n";
    }
    return 0;
}
