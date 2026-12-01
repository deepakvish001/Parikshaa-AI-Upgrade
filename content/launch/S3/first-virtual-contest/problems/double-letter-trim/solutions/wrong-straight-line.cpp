#include <bits/stdc++.h>
using namespace std;

// Bug: treats the garland as a straight string and forgets that the last flower touches the
// first. For aabbbca (sample 1) the 2 a's at the ends and the a at the start are 1 block in
// the circle; this prints 3 instead of 4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        int removed = 0;
        for (int i = 1; i < n; i++)
            if (s[i] == s[i - 1]) removed++;
        out += to_string(removed) + "\n";
    }
    cout << out;
    return 0;
}
