#include <iostream>
using namespace std;

int main() {
    int h, m, k;
    cin >> h >> m >> k;
    int total = h * 60 + m + k;
    cout << total / 60 << " " << total % 60 << "\n";   // the hour can go past 23
    return 0;
}
