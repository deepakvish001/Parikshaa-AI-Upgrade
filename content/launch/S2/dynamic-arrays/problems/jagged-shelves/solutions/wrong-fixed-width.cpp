#include <bits/stdc++.h>
using namespace std;

// Wrong: one fixed width for every shelf, like a 2D grid. A shelf with more than W items writes
// past the end of its row (into the next shelf's row, or past the whole array): undefined behaviour,
// and items above W are lost or read back as another shelf's items.
const int W = 1000;
static long long shelf[10001][W];
static int sz[10001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int i = 0; i < n; i++) {
        cin >> sz[i];
        for (int j = 0; j < sz[i]; j++) cin >> shelf[i][j];
    }
    int q;
    cin >> q;
    for (int j = 0; j < q; j++) {
        int s, p;
        cin >> s >> p;
        if (p > sz[s - 1]) cout << "OUT\n";
        else cout << shelf[s - 1][p - 1] << '\n';
    }
    return 0;
}
