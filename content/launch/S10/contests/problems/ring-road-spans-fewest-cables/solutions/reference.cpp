#include <bits/stdc++.h>
using namespace std;

long long fewestCables(int n, const vector<long long>& a) {
    long long rises = 0, top = 0;
    for (int i = 0; i < n; i++) {
        long long step = a[i] - a[(i + n - 1) % n];
        rises += step > 0 ? step : 0;  // viz: span
        if (a[i] > top) top = a[i];
    }
    return rises > top ? rises : top;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << fewestCables(n, a) << '\n';
    return 0;
}
