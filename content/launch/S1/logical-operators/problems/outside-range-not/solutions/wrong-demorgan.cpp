#include <iostream>
using namespace std;

int main() {
    int x, lo, hi;
    cin >> x >> lo >> hi;
    // pushed the ! inside but kept &&: "x < lo AND x > hi" can never be true
    if (!(lo <= x) && !(x <= hi)) {
        cout << "YES\n";
    } else {
        cout << "NO\n";
    }
    return 0;
}
