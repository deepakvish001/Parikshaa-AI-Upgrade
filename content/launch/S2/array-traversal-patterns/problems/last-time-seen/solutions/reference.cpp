#include <bits/stdc++.h>
using namespace std;

// Walk from the back: the first match we meet there is the last one in the list.
int lastPosition(const vector<int>& a, int x) {
    for (int i = (int)a.size() - 1; i >= 0; i--) {
        if (a[i] == x) {  // viz: check
            return i + 1;  // viz: found
        }
    }
    return -1;  // viz: missing
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        out += to_string(lastPosition(a, x));
        out += '\n';
    }
    cout << out;
    return 0;
}
