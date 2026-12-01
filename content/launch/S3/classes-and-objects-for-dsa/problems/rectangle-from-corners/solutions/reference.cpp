#include <bits/stdc++.h>
using namespace std;

// One rectangle. The fields are 64-bit so width() * height() is done in 64 bits (it can reach 10^18).
struct Rect {
    long long x1, y1, x2, y2;

    long long width() const { return x2 - x1; }
    long long height() const { return y2 - y1; }
    long long area() const { return width() * height(); }
    long long perimeter() const { return 2 * (width() + height()); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        Rect r{x1, y1, x2, y2};              // viz: make
        long long area = r.area();           // viz: area
        long long per = r.perimeter();       // viz: perimeter
        out += to_string(area) + ' ' + to_string(per) + '\n';   // viz: answer
    }
    cout << out;
    return 0;
}
