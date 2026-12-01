#include <iostream>
using namespace std;

int main() {
    int s;
    cin >> s;
    int h = s / 3600;
    int m = s % 3600 / 60;
    int sec = s % 3600;      // forgets that the full minutes were already taken out
    cout << h << " " << m << " " << sec << "\n";
    return 0;
}
