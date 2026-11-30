#include <bits/stdc++.h>
using namespace std;

long long calls = 0;

// Ways to walk from (r, c) to (0, 0) moving only up or left.
long long paths(int r, int c) {
    calls++;
    if (r == 0 || c == 0) return 1;              // one straight line left
    return paths(r - 1, c) + paths(r, c - 1);    // trust both smaller grids
}

int main() {
    cout << paths(2, 2) << " " << calls << "\n";
    calls = 0;
    cout << paths(10, 10) << " " << calls << "\n";
    return 0;
}
