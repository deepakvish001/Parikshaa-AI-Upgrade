#include <bits/stdc++.h>
using namespace std;

// Mistake: compacts correctly and prints the right k, but then prints all n boxes of the array.
// The boxes after index k - 1 still hold old numbers, so the second line is too long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    int slow = 0;
    for (int fast = 1; fast < n; fast++) {
        if (a[fast] != a[slow]) {
            slow++;
            a[slow] = a[fast];
        }
    }
    cout << slow + 1 << "\n";
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << a[i];
    cout << "\n";
    return 0;
}
