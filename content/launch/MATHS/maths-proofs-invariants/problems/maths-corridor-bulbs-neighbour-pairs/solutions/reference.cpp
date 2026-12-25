#include <bits/stdc++.h>
using namespace std;

// bulbs is a string of '0' and '1'. Return the fewest presses, or -1.
long long minPresses(int n, const string& bulbs) {
    int odd = 0;
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        if (bulbs[i] == '1') odd ^= 1;
        presses += odd;  // viz: walk
    }
    return odd ? -1 : presses;
}

int main() {
    int n;
    string bulbs;
    cin >> n >> bulbs;
    cout << minPresses(n, bulbs) << '\n';
    return 0;
}
