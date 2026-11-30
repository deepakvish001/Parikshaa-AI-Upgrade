#include <bits/stdc++.h>
using namespace std;

// At most about 1.7 * 10^6 leaves for one n, so int is enough. The depth is at most 28.
int countLeaves(int n) {
    // Base case: a group of 0 or 1 students cannot split. It is one leaf.
    if (n <= 1) return 1;  // viz: leaf
    // Leap of faith: countLeaves(m) gives the leaves under a group of m.
    // This group's leaves are the leaves of its two parts.
    int half = countLeaves(n / 2);
    int third = countLeaves(n / 3);
    int total = half + third;  // viz: join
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
        cin >> n;
        out += to_string(countLeaves(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
