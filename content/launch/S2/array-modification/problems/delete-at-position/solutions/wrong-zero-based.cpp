#include <bits/stdc++.h>
using namespace std;

// Wrong: uses p as the box number, forgetting that p counts from 1, so it removes the
// passenger one seat behind the one who got off (and keeps the one who left).
int deleteAt(vector<int>& a, int size, int p) {
    for (int i = p; i < size - 1; i++) {
        a[i] = a[i + 1];
    }
    size--;
    return size;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int p;
    cin >> p;
    int newSize = deleteAt(a, n, p);
    for (int i = 0; i < newSize; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << '\n';
    return 0;
}
