#include <bits/stdc++.h>
using namespace std;

int movePlates(int n, char src, char dst, char via, string& moves) {
    // Base case: a single plate goes straight from src to dst.
    if (n == 1) {
        moves += string("plate 1: ") + src + " -> " + dst + "\n";  // viz: base
        return 1;
    }
    // Leap of faith: movePlates(n - 1, ...) moves the n - 1 smaller plates correctly.
    // 1. Park the n - 1 smaller plates on the helper shelf.
    int first = movePlates(n - 1, src, via, dst, moves);
    // 2. Plate n is now alone on src, and dst is empty: move it.
    moves += "plate " + to_string(n) + ": " + src + " -> " + dst + "\n";  // viz: big
    // 3. Bring the n - 1 plates from the helper onto plate n.
    int second = movePlates(n - 1, via, dst, src, moves);
    int total = first + 1 + second;  // viz: done
    return total;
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
        int count = movePlates(n, src, dst, via, moves);
        out += to_string(count) + "\n" + moves;
    }
    cout << out;
    return 0;
}
