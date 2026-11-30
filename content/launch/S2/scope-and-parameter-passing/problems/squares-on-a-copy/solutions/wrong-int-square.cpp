#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps everything in int. 100000 * 100000 = 10^10 does not fit, so the
// multiplication overflows (undefined behaviour) for big readings.
vector<int> squaredCopy(const vector<int>& a) {
    vector<int> b(a.size());
    for (size_t i = 0; i < a.size(); i++) b[i] = a[i] * a[i];
    return b;
}

void printLine(const vector<int>& v) {
    for (size_t i = 0; i < v.size(); i++) cout << (i ? " " : "") << v[i];
    cout << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    printLine(a);
    printLine(squaredCopy(a));
    printLine(a);
    return 0;
}
