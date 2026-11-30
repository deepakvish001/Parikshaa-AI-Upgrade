#include <bits/stdc++.h>
using namespace std;

// Bug (too slow): keeps 1 flag per desk and, for near x, walks outward x, x - 1, x + 1,
// x - 2, x + 2, ... until it meets a free desk. That is O(n) per near. When almost every desk
// is taken and the free ones are far from x, 6 * 10^4 near lines cost about 6 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    string sheet, out, op;
    cin >> sheet;
    vector<char> isFree(n + 2, 0);
    int total = 0;
    for (int d = 1; d <= n; d++)
        if (sheet[d - 1] == '.') { isFree[d] = 1; total++; }
    for (int k = 0; k < q; k++) {
        int x;
        cin >> op >> x;
        if (op == "take") {
            if (isFree[x]) { isFree[x] = 0; total--; }
        } else if (op == "free") {
            if (!isFree[x]) { isFree[x] = 1; total++; }
        } else if (total == 0) {
            out += "NONE\n";
        } else {
            int best = -1;
            for (int dist = 0; best < 0; dist++) {
                if (x - dist >= 1 && isFree[x - dist]) best = x - dist;
                else if (x + dist <= n && isFree[x + dist]) best = x + dist;
            }
            out += to_string(best) + '\n';
        }
    }
    cout << out;
    return 0;
}
