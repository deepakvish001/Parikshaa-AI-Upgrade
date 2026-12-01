#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s;
    cin >> s;                                         // viz: read
    int h = s / 3600;                                 // viz: hours
    int m = s % 3600 / 60;                            // viz: minutes
    int sec = s % 60;                                 // viz: seconds
    cout << h << " " << m << " " << sec << "\n";     // viz: print
    return 0;
}
