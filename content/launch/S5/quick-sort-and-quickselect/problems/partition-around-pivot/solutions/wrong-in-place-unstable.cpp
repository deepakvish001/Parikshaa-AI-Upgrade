#include <bits/stdc++.h>
using namespace std;

// Wrong: an in-place three-way partition (the Dutch national flag pass from the lesson).
// The groups and their sizes are right, but swaps jump cards over each other, so the
// order inside the groups is lost. The problem asks for a stable split.
int main() {
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    int lt = 0, i = 0, gt = n - 1;
    while (i <= gt) {
        if (a[i] < x) swap(a[lt++], a[i++]);
        else if (a[i] > x) swap(a[i], a[gt--]);
        else i++;
    }
    for (int k = 0; k < n; k++) cout << (k ? " " : "") << a[k];
    cout << "\n" << lt << " " << gt - lt + 1 << " " << n - 1 - gt << "\n";
    return 0;
}
