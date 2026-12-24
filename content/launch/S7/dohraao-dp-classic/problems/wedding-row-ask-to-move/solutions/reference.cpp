#include <bits/stdc++.h>
using namespace std;

int fewestToMove(const vector<int>& a) {
    int n = a.size(), top = 0;
    vector<int> keep(n, 1);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++)
            if (a[j] <= a[i]) keep[i] = max(keep[i], keep[j] + 1);
        top = max(top, keep[i]);  // viz: person
    }
    return n - top;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fewestToMove(a) << '\n';
    return 0;
}
