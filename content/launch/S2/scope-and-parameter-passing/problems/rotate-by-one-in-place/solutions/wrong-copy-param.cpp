#include <bits/stdc++.h>
using namespace std;

// Wrong: the parameter has no &, so a is a full copy. The rotation is right, but it
// happens on the copy, and main prints its own vector unchanged.
void rotateLeftOnce(vector<int> a) {
    int n = a.size();
    int first = a[0];
    for (int i = 0; i + 1 < n; i++) a[i] = a[i + 1];
    a[n - 1] = first;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    rotateLeftOnce(a);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << a[i];
    cout << '\n';
    return 0;
}
