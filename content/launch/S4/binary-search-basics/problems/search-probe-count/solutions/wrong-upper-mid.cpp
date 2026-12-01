#include <bits/stdc++.h>
using namespace std;

// Bug: takes the upper middle, mid = lo + (hi - lo + 1) / 2. The statement's template rounds down, so on an even
// range this looks at a different entry and the counts differ.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 0, hi = n - 1, looks = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo + 1) / 2;
            looks++;
            if (a[mid] == x) break;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        cout << looks << '\n';
    }
    return 0;
}
