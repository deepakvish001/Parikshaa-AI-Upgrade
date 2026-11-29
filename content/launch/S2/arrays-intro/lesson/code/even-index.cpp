#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Every second box: 0, 2, 4, ...
    for (int i = 0; i < n; i += 2) cout << (i > 0 ? " " : "") << a[i];
    cout << '\n';
    // Boxes whose value is bigger than the box before it.
    int rises = 0;
    for (int i = 1; i < n; i++)
        if (a[i] > a[i - 1]) rises++;
    cout << "rises " << rises << '\n';
    return 0;
}
