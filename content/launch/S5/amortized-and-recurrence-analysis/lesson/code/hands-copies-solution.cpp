#include <bits/stdc++.h>
using namespace std;

// A dynamic array starts with capacity c and doubles whenever it is full.
// After n pushes, print the total number of copied items and the final capacity.
int main() {
    long long n, c;
    cin >> n >> c;
    long long copies = 0, cap = c;
    // Every time the array is full, all cap items move once and cap doubles.
    // That happens while cap < n, so the loop runs only about log2(n / c) times.
    while (cap < n) {
        copies += cap;
        cap *= 2;
    }
    cout << copies << " " << cap << "\n";
    return 0;
}
