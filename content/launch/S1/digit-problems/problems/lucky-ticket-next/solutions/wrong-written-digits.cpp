#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int n;
    cin >> n;
    int m = n;
    bool found = false;
    while (!found) {
        // takes "the first 3 digits" of the number as it is WRITTEN, without the leading zeros:
        // for 2011 it uses 201 and 011, but the ticket is 002011, so the halves are 002 and 011
        int d = 0, t = m;
        while (t > 0) {
            d++;
            t = t / 10;
        }
        int p = 1;
        while (d > 3) {
            p = p * 10;
            d--;
        }
        int left = m / p;
        int right = m % 1000;
        int sl = 0, sr = 0;
        t = left;
        while (t > 0) {
            sl = sl + t % 10;
            t = t / 10;
        }
        t = right;
        while (t > 0) {
            sr = sr + t % 10;
            t = t / 10;
        }
        if (sl == sr) {
            found = true;
        } else {
            m = m + 1;
        }
    }
    cout << setw(6) << setfill('0') << m << "\n";
    return 0;
}
