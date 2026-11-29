#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case is i == n - 1 and returns 0, so the last letter is never checked.
int countFrom(const string& s, int i, char c) {
    if (i == (int)s.size() - 1) return 0;
    return (s[i] == c ? 1 : 0) + countFrom(s, i + 1, c);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string w;
        char c;
        cin >> w >> c;
        cout << countFrom(w, 0, c) << '\n';
    }
    return 0;
}
