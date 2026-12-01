#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    while (t--) {
        int l, w;
        cin >> l >> w;
        long long area = l * w;   // l * w is worked out as an int first and overflows; only then is it widened
        cout << area << "\n";
    }
    return 0;
}
