#include <bits/stdc++.h>
using namespace std;

// Does s read the same both ways if the card at index skip is left out (skip = -1: leave none out)?
bool readsSameWithout(const string& s, int skip) {
    int i = 0, j = (int)s.size() - 1;
    while (true) {
        if (i == skip) i++;
        if (j == skip) j--;
        if (i >= j) return true;
        if (s[i] != s[j]) return false;
        i++;
        j--;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head;
        string letters;
        cin >> n >> head >> letters;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        string s;
        for (int cur = head; cur != 0; cur = nxt[cur]) s += letters[cur - 1];
        // SLOW: tries every card as the one to remove, and checks the whole banner each time: O(n^2).
        // On a banner like a...a b c d a...a every check runs to the middle before it fails.
        bool ok = readsSameWithout(s, -1);
        for (int skip = 0; skip < n && !ok; skip++) ok = readsSameWithout(s, skip);
        out += ok ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
