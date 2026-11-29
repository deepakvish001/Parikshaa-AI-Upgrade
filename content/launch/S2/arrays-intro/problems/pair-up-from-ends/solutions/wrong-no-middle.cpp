#include <bits/stdc++.h>
using namespace std;

// Wrong: prints the n / 2 pairs and stops. When n is odd, the student in the middle
// has no partner and is never printed.
void printPairs(const vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n / 2; i++) {
        cout << a[i] << ' ' << a[n - 1 - i] << '\n';
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    printPairs(a);
    return 0;
}
