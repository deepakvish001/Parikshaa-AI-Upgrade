#include <bits/stdc++.h>
using namespace std;

int fewestToMove(const vector<int>& a) {
    int n = a.size(), last = 0, moved = 0;
    for (int x : a) {
        if (x >= last) last = x;
        else moved++;
    }
    return moved;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fewestToMove(a) << '\n';
    return 0;
}
