#include <bits/stdc++.h>
using namespace std;

// Bug: counts the places where an id differs from the one just before it. That counts
// visitors only when equal ids sit together, which needs a sort first. In the first sample
// it prints 8 instead of 4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int count = 1;
    for (int i = 1; i < n; i++)
        if (a[i] != a[i - 1]) count++;
    cout << count << '\n';
    return 0;
}
