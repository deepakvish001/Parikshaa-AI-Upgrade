#include <bits/stdc++.h>
using namespace std;

// c[i] is the channel of tower i + 1; the last tower is next to the first.
int minRetunes(const vector<int>& c) {
    int n = c.size();
    int start = -1;
    for (int i = 0; i < n; i++) {
        if (c[i] != c[(i + n - 1) % n]) {
            start = i;
            break;
        }
    }
    if (start < 0) return n == 1 ? 0 : (n + 1) / 2;
    int total = 0, length = 0;
    for (int k = 0; k < n; k++) {
        int i = (start + k) % n;
        length++;
        if (c[(i + 1) % n] != c[i]) {  // viz: look
            total += length / 2;
            length = 0;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << minRetunes(c) << '\n';
    return 0;
}
