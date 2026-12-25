#include <bits/stdc++.h>
using namespace std;

int fairScore(const vector<int>& a) {
    int total = 0, low = a[0], high = a[0];
    for (int x : a) {
        total += x;  // viz: add
        if (x < low) low = x;
        if (x > high) high = x;
    }
    return total - low - high;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fairScore(a) << '\n';
    return 0;
}
