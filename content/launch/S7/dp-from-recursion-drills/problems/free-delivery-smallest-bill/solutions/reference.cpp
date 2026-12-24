#include <bits/stdc++.h>
using namespace std;

int smallestBill(int n, int t, const vector<int>& price) {
    int top = 0;
    for (int p : price) top += p;
    vector<char> can(top + 1, 0);
    can[0] = 1;
    for (int p : price) {
        for (int s = top; s >= p; s--)
            if (can[s - p]) can[s] = 1;
        // viz: thing
    }
    for (int s = t; s <= top; s++)
        if (can[s]) return s;
    return -1;
}

int main() {
    int n, t;
    cin >> n >> t;
    vector<int> price(n);
    for (int& p : price) cin >> p;
    cout << smallestBill(n, t, price) << '\n';
    return 0;
}
