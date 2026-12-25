#include <bits/stdc++.h>
using namespace std;

// Return the new line; a has at least one number.
vector<int> oneSwapDown(vector<int> a) {
    int n = a.size();
    int i = n - 2;
    while (i >= 0 && a[i] <= a[i + 1]) {
        i--;  // viz: back
    }
    if (i < 0) return a;
    int best = i + 1;
    for (int j = i + 1; j < n; j++) {
        if (a[j] < a[i] && a[j] > a[best]) best = j;  // viz: look
    }
    swap(a[i], a[best]);
    return a;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> line = oneSwapDown(a);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << line[i];
    cout << '\n';
    return 0;
}
