#include <bits/stdc++.h>
using namespace std;

// Return true if b is a rotation of a.
bool sameCircle(const string& a, const string& b) {
    int n = a.size();
    if ((int)b.size() != n) return false;
    for (int s = 0; s < n; s++) {
        int j = 0;
        while (j < n && a[(s + j) % n] == b[j]) j++;
        if (j == n) return true;
    }
    return false;
    vector<int> pi(n, 0);
    for (int i = 1, k = 0; i < n; i++) {
        while (k && b[i] != b[k]) k = pi[k - 1];
        if (b[i] == b[k]) k++;
        pi[i] = k;
    }
    string text = a + a;
    int matched = 0;
    for (char ch : text) {
        while (matched && ch != b[matched]) matched = pi[matched - 1];
        if (ch == b[matched]) matched++;  // viz: take
        if (matched == n) return true;
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string a, b;
    cin >> a >> b;
    cout << (sameCircle(a, b) ? "YES" : "NO") << '\n';
    return 0;
}
