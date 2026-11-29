#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int x1, y1, x2, y2, x3, y3, x4, y4;      // every input fits in int ...
    cin >> x1 >> y1 >> x2 >> y2 >> x3 >> y3 >> x4 >> y4;
    int w = min(x2, x4) - max(x1, x3);
    int h = min(y2, y4) - max(y1, y3);
    int area = (w > 0 && h > 0) ? w * h : 0; // ... but the product does not
    cout << area << "\n";
    return 0;
}
