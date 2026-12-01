#include <bits/stdc++.h>
using namespace std;

// Two answers at once: write them into the caller's variables.
void minAndMax(const vector<int>& a, int& lo, int& hi) {
    lo = a[0];
    hi = a[0];
    for (int x : a) {
        if (x < lo) lo = x;
        if (x > hi) hi = x;
    }
}

int main() {
    vector<int> temps = {31, 18, 27, 40, 22};
    int lo, hi;
    minAndMax(temps, lo, hi);
    cout << "min " << lo << ", max " << hi << '\n';
    return 0;
}
