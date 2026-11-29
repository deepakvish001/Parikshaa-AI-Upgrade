#include <bits/stdc++.h>
using namespace std;

// Wrong: stops the loop at i < n - 1 ("the last index is n - 1, so stop there"),
// which never runs for i = n - 1, so the last item is never printed.
void printNumbered(const vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n - 1; i++) {
        cout << i + 1 << ": " << a[i] << '\n';
    }
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    printNumbered(a);
    return 0;
}
