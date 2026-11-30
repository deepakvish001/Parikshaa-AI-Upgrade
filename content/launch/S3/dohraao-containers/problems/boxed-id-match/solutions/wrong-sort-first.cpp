#include <bits/stdc++.h>
using namespace std;

// Bug: sorts a and b in place to count common ids with 2 pointers (that part is right), and
// then counts equal positions on the SORTED arrays. Sorting moved the ids, so positions mean
// nothing any more.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    long long same = 0, found = 0;
    for (int i = 0, j = 0; i < n && j < n;) {
        if (a[i] == b[j]) {
            found++;
            i++;
            j++;
        } else if (a[i] < b[j]) {
            i++;
        } else {
            j++;
        }
    }
    for (int i = 0; i < n; i++)
        if (a[i] == b[i]) same++;
    cout << same << ' ' << found << '\n';
    return 0;
}
