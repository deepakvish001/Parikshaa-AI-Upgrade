#include <bits/stdc++.h>
using namespace std;

// pins[i] is 'U' or 'D', clockwise on a circle. Return the fewest taps, or -1.
int fewestTaps(int n, int k, const string& pins) {
    if (k == 2) {
        if (n % 2 == 1) return -1;
        int off = 0;
        for (int i = 0; i < n; i++) off += (pins[i] == 'U') != (i % 2 == 0);
        return min(off, n - off);
    }
    int start = -1;
    for (int i = 0; i < n; i++) {
        if (pins[i] != pins[(i + n - 1) % n]) {
            start = i;
            break;
        }
    }
    if (start < 0) return (n + k - 1) / k;
    int taps = 0, length = 0;
    for (int step = 0; step < n; step++) {
        int i = (start + step) % n;
        length++;
        if (pins[(i + 1) % n] != pins[i]) {
            taps += length / k;  // viz: block
            length = 0;
        }
    }
    return taps;
}

int main() {
    int n, k;
    string pins;
    cin >> n >> k >> pins;
    cout << fewestTaps(n, k, pins) << '\n';
    return 0;
}
