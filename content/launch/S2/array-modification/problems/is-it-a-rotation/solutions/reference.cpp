#include <bits/stdc++.h>
using namespace std;

// Is b equal to a rotated left by k? Check b[i] == a[(i + k) % n] box by box.
bool matchesAt(const vector<int>& a, const vector<int>& b, int k) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        if (b[i] != a[(i + k) % n])
            return false;  // viz: miss
    }
    return true;  // viz: match
}

// The smallest k >= 0 with b = a rotated left by k, or -1 if there is none.
int findRotation(const vector<int>& a, const vector<int>& b) {
    int n = a.size();
    for (int k = 0; k < n; k++) {
        if (matchesAt(a, b, k)) return k;
    }
    return -1;  // viz: none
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
