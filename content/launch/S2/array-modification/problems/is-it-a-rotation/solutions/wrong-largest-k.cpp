#include <bits/stdc++.h>
using namespace std;

bool matchesAt(const vector<int>& a, const vector<int>& b, int k) {
    int n = a.size();
    for (int i = 0; i < n; i++)
        if (b[i] != a[(i + k) % n]) return false;
    return true;
}

// Wrong: keeps going after a match and remembers the last k that works, so when several
// k work (repeating stickers) it prints the largest one instead of the smallest.
int findRotation(const vector<int>& a, const vector<int>& b) {
    int n = a.size(), answer = -1;
    for (int k = 0; k < n; k++)
        if (matchesAt(a, b, k)) answer = k;
    return answer;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n), b(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        for (int i = 0; i < n; i++) cin >> b[i];
        int k = findRotation(a, b);
        if (k == -1) cout << "NO\n";
        else cout << "YES " << k << '\n';
    }
    return 0;
}
