#include <bits/stdc++.h>
using namespace std;

// Wrong: the reverse loop stops while i > 0, so box 0 (the first person) is never copied
// and the last box of r keeps its starting value 0.
vector<int> reverseQueue(const vector<int>& a) {
    int n = a.size();
    vector<int> r(n);
    int j = 0;
    for (int i = n - 1; i > 0; i--) {
        r[j] = a[i];
        j++;
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> r = reverseQueue(a);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << r[i];
    }
    cout << '\n';
    return 0;
}
