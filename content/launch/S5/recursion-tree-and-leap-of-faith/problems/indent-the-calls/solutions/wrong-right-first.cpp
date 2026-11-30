#include <bits/stdc++.h>
using namespace std;

// Wrong: calls walk(n - 2) before walk(n - 1). The tree has the same calls and the same count,
// but the lines come out in a different order.
int walk(int n, int depth) {
    cout << string(2 * depth, ' ') << "walk(" << n << ")\n";
    if (n < 2) return 1;
    int right = walk(n - 2, depth + 1);
    int left = walk(n - 1, depth + 1);
    return 1 + left + right;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        int calls = walk(n, 0);
        cout << "calls: " << calls << '\n';
    }
    return 0;
}
