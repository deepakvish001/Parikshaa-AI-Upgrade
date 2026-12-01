#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int m = n + 1;               // starts after n, so n itself is never checked
    while (true) {
        int t = m;
        int s = 0;
        while (t > 0) {
            s += t % 10;
            t /= 10;
        }
        if (s % 10 == 0) {
            break;
        }
        m++;
    }
    cout << m << "\n";
    return 0;
}
