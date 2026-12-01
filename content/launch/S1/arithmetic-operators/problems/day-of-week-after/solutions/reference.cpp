#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d, n;
    cin >> d >> n;                          // viz: read
    int s = d + n;                          // viz: sum
    int day = s % 7;                        // viz: day
    cout << day << "\n";                    // viz: print
    return 0;
}
