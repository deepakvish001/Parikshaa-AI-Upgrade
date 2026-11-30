#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long sum = 0;
    int best = 0;                       // index of the maximum, starting from box 0
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] > a[best]) best = i;   // strict >: the first maximum wins
    }
    cout << "sum " << sum << '\n';
    cout << "max " << a[best] << " at index " << best << '\n';
    return 0;
}
