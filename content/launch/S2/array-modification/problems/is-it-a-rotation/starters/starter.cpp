#include <bits/stdc++.h>
using namespace std;

// Return true if b is a rotated left by k: b[i] == a[(i + k) % n] for every i.
bool matchesAt(const vector<int>& a, const vector<int>& b, int k) {
    // TODO: your code here
    return false;
}

// Return the smallest k >= 0 with b = a rotated left by k, or -1 if there is none.
// Tip: try every k with matchesAt.
int findRotation(const vector<int>& a, const vector<int>& b) {
    // TODO: your code here
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n), b(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        for (int i = 0; i < n; i++) cin >> b[i];
        int k = findRotation(a, b);
        out += (k == -1 ? string("NO") : "YES " + to_string(k));
        out += '\n';
    }
    cout << out;
    return 0;
}
