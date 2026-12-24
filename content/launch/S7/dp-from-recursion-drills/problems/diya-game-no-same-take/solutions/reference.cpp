#include <bits/stdc++.h>
using namespace std;

int firstMove(int n, const vector<int>& moves) {
    vector<int> wins(n + 1, 0), one(n + 1, 0);
    for (int x = 1; x <= n; x++) {
        for (int m : moves) {
            if (m > x) break;
            int y = x - m;
            if (wins[y] == 0 || (wins[y] == 1 && one[y] == m)) {
                if (wins[x] == 0) one[x] = m;
                if (++wins[x] == 2) break;
            }
        }  // viz: diyas
    }
    return one[n];
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> moves(k);
    for (int& m : moves) cin >> m;
    cout << firstMove(n, moves) << '\n';
    return 0;
}
