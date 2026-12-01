#include <bits/stdc++.h>
using namespace std;

// WRONG: counts the equal neighbouring pairs. In a run of 3 equal flags there are 2 pairs,
// but repainting the middle flag fixes both: it prints 2 where 1 repaint is enough.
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
        int pairs = 0;
        for (int i = 1; i < n; i++)
            if (s[i] == s[i - 1]) pairs++;
        out += to_string(pairs) + "\n";
    }
    cout << out;
    return 0;
}
