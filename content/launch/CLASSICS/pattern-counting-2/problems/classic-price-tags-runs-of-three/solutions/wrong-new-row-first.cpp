#include <bits/stdc++.h>
using namespace std;

// Return true if the sorted tokens split into rows of 3 or more.
bool canSplit(int n, const vector<int>& tokens) {
    int top = tokens[n - 1] + 4;
    vector<int> left(top, 0), need(top, 0);
    for (int x : tokens) left[x]++;
    for (int x : tokens) {
        if (left[x] == 0) continue;
        left[x]--;
        if (need[x] > 0 && !(left[x + 1] > 0 && left[x + 2] > 0)) {
            need[x]--;
            need[x + 1]++;  // viz: extend
        } else if (left[x + 1] > 0 && left[x + 2] > 0) {
            left[x + 1]--;
            left[x + 2]--;
            need[x + 3]++;  // viz: open
        } else {
            return false;
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tokens(n);
    for (int& x : tokens) cin >> x;
    cout << (canSplit(n, tokens) ? "YES" : "NO") << '\n';
    return 0;
}
