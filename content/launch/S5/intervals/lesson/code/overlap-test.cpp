#include <bits/stdc++.h>
using namespace std;

// Two intervals overlap when the later start comes before the earlier end.
// Closed [a, b] includes its end points, so a shared point counts: use <=.
// Half-open [a, b) stops just before b, so a shared point does not count: use <.
bool overlapClosed(int a, int b, int c, int d) { return max(a, c) <= min(b, d); }
bool overlapHalfOpen(int a, int b, int c, int d) { return max(a, c) < min(b, d); }

int main() {
    int pairs[5][4] = {{2, 6, 5, 9}, {2, 6, 6, 8}, {2, 6, 7, 9}, {3, 10, 4, 5}, {9, 12, 2, 10}};
    for (auto& p : pairs) {
        int a = p[0], b = p[1], c = p[2], d = p[3];
        cout << "(" << a << "," << b << ") and (" << c << "," << d << "): closed "
             << (overlapClosed(a, b, c, d) ? "yes" : "no") << ", half-open "
             << (overlapHalfOpen(a, b, c, d) ? "yes" : "no");
        int lo = max(a, c), hi = min(b, d);  // the common part, if it has length
        if (lo < hi) cout << ", common part " << lo << " to " << hi;
        cout << "\n";
    }
}
