#include <bits/stdc++.h>
using namespace std;

// Wrong: swaps without a temporary. After a[0] = a[n - 1], the old first value is gone,
// so a[n - 1] = a[0] copies the last value back: both ends end up holding the last value.
void swapEnds(vector<int>& a) {
    int n = a.size();
    a[0] = a[n - 1];
    a[n - 1] = a[0];
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    swapEnds(a);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << '\n';
    return 0;
}
