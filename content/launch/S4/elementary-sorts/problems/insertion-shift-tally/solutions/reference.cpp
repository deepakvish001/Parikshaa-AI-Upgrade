#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    // At most n(n-1)/2 = 4498500 shifts for n = 3000: an int is enough.
    int shifts = 0;
    for (int i = 1; i < n; i++) {
        int key = a[i];  // take stamp i out; places 0 .. i - 1 are already sorted
        int j = i - 1;
        while (j >= 0 && a[j] > key) {  // strictly larger: an equal stamp stays in front of the key
            a[j + 1] = a[j];
            shifts++;  // viz: shift
            j--;
        }
        a[j + 1] = key;  // viz: place
    }
    cout << shifts << '\n';
    return 0;
}
