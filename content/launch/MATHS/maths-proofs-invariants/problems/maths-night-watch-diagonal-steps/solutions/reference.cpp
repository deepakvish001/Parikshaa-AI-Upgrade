#include <bits/stdc++.h>
using namespace std;

// entry i is (t[i], x[i], y[i]). Return the 1-based number of the first impossible one, or 0.
int firstWrong(int n, const vector<long long>& t, const vector<long long>& x, const vector<long long>& y) {
    long long lastT = 0, lastX = 0, lastY = 0;
    for (int i = 0; i < n; i++) {
        long long d = t[i] - lastT;
        long long dx = llabs(x[i] - lastX);
        long long dy = llabs(y[i] - lastY);
        if (dx > d || dy > d || (d - dx) % 2 || (d - dy) % 2) return i + 1;  // viz: check
        lastT = t[i];
        lastX = x[i];
        lastY = y[i];
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), x(n), y(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> x[i] >> y[i];
    cout << firstWrong(n, t, x, y) << '\n';
    return 0;
}
