#include <bits/stdc++.h>
using namespace std;

// Return the points from k back to the tank (point 1).
vector<int> valvePath(int k) {
    vector<int> path;
    while (k >= 1) {
        path.push_back(k);  // viz: up
        k /= 2;
    }
    return path;
}

int main() {
    int k;
    cin >> k;
    for (int point : valvePath(k)) cout << point << ' ';
    cout << '\n';
    return 0;
}
