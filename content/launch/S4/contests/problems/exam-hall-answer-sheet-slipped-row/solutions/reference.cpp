#include <bits/stdc++.h>
using namespace std;

int marks(char right, char mark) {
    if (mark == '.') return 0;
    return right == mark ? 3 : -1;
}

// key[i] is the right option, sheet[i] is row i. Return the best total.
int bestScore(int n, const string& key, const string& sheet) {
    int above = 0;
    for (int i = 0; i < n; i++) above += marks(key[i], sheet[i]);
    int best = above, below = 0;
    for (int p = n - 1; p >= 0; p--) {
        above -= marks(key[p], sheet[p]);
        if (p + 1 < n) below += marks(key[p], sheet[p + 1]);
        best = std::max(best, above + below);  // viz: strike
    }
    return best;
}

int main() {
    int n;
    string key, sheet;
    cin >> n >> key >> sheet;
    cout << bestScore(n, key, sheet) << '\n';
    return 0;
}
