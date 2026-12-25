#include <bits/stdc++.h>
using namespace std;

// path[0..n] has '.' and '#'. Return the smallest winning first move, or 0.
int shortestWin(int n, int k, const string& path) {
    int last = 0;
    for (int x = 1; x < n; x++) {
        if (path[x] == '.' && x - last > k) last = x;  // viz: tile
    }
    return n - last <= k ? n - last : 0;
}

int main() {
    int n, k;
    string path;
    cin >> n >> k >> path;
    cout << shortestWin(n, k, path) << '\n';
    return 0;
}
