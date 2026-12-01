#include <bits/stdc++.h>
using namespace std;

// Wrong: the moves are right, but the count is printed as 2^n ("n plates, so 2^n moves"),
// which is one more than the real count 2^n - 1.
void movePlates(int n, char src, char dst, char via, string& moves) {
    if (n == 0) return;
    movePlates(n - 1, src, via, dst, moves);
    moves += "plate " + to_string(n) + ": " + src + " -> " + dst + "\n";
    movePlates(n - 1, via, dst, src, moves);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        char src, dst;
        cin >> n >> src >> dst;
        char via = (char)('A' + 'B' + 'C' - src - dst);
        string moves;
        movePlates(n, src, dst, via, moves);
        out += to_string(1 << n) + "\n" + moves;
    }
    cout << out;
    return 0;
}
