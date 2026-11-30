#include <bits/stdc++.h>
using namespace std;

int walk(int n, int depth, string& lines) {
    // This call starts: print it, 2 spaces for every level above it.
    lines += string(2 * depth, ' ') + "walk(" + to_string(n) + ")\n";  // viz: visit
    // Base case: walk(0) and walk(1) are leaves. They count only themselves.
    if (n < 2) {
        int total = 1;  // viz: leaf
        return total;
    }
    // Leap of faith: each child prints its whole subtree and returns its number of calls.
    int left = walk(n - 1, depth + 1, lines);
    int right = walk(n - 2, depth + 1, lines);
    int total = 1 + left + right;  // viz: combine
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string lines;
    while (t--) {
        int n;
        cin >> n;
        int calls = walk(n, 0, lines);
        lines += "calls: " + to_string(calls) + "\n";
    }
    cout << lines;
    return 0;
}
