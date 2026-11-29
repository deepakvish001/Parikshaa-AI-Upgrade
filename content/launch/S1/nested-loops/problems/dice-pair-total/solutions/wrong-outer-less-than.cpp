#include <iostream>
using namespace std;

int main() {
    int a, b, s;
    cin >> a >> b >> s;
    int count = 0;
    for (int x = 1; x < a; x++) {        // < instead of <=: the face a is never tried
        for (int y = 1; y <= b; y++) {
            if (x + y == s) {
                count++;
            }
        }
    }
    cout << count << "\n";
    return 0;
}
