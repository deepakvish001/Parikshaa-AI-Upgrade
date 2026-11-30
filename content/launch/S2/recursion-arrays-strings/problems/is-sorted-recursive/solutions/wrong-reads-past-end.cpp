#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case is i == n, one step too late. The call with i = n - 1
// compares a[n - 1] with a[n], which is outside the array: undefined behaviour.
// Whatever happens to lie after the array decides the answer for sorted arrays.
int firstDrop(const vector<long long>& a, int i) {
    if (i == (int)a.size()) return -1;
    if (a[i] > a[i + 1]) return i;
    return firstDrop(a, i + 1);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        int d = firstDrop(a, 0);
        if (d == -1) cout << "SORTED\n";
        else cout << d << "\n";
    }
    return 0;
}
