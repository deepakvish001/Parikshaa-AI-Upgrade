#include <bits/stdc++.h>
using namespace std;

// up[i] for i = 2..n; letters is a list of house numbers.
int shortestWalk(int n, const vector<int>& up, const vector<int>& letters) {
    vector<int> depth(n + 1, 0);
    for (int i = 2; i <= n; i++) depth[i] = depth[up[i]] + 1;
    vector<char> needed(n + 1, 0);
    int deepest = 0;
    for (int h : letters) {
        needed[h] = 1;
        deepest = std::max(deepest, depth[h]);
    }
    int lanes = 0;
    for (int v = n; v >= 2; v--)
        if (needed[v]) {  // viz: up
            needed[up[v]] = 1;
            lanes++;
        }
    return 2 * lanes - deepest;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> up(n + 1, 0), letters(k);
    for (int i = 2; i <= n; i++) cin >> up[i];
    for (int& h : letters) cin >> h;
    cout << shortestWalk(n, up, letters) << '\n';
    return 0;
}
