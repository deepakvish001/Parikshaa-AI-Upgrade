#include <bits/stdc++.h>
using namespace std;

// Return the ropes tied when platform 1, 2, ..., n is first reached.
vector<int> ropesSeen(int n, const vector<int>& left, const vector<int>& right) {
    vector<int> way = right, seen(n + 1, 0);
    int at = 1, ropes = 0;
    while (at) {
        if (!left[at]) {
            seen[at] = ropes;  // viz: leaf
            at = way[at];
            continue;
        }
        int q = left[at];
        while (way[q] && way[q] != at) q = way[q];
        if (!way[q]) {
            seen[at] = ropes;
            way[q] = at;
            ropes++;  // viz: tie
            at = left[at];
        } else {
            way[q] = 0;
            ropes--;
            at = way[at];
        }
    }
    return vector<int>(seen.begin() + 1, seen.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int p = 1; p <= n; p++) cin >> left[p] >> right[p];
    vector<int> seen = ropesSeen(n, left, right);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << seen[i];
    cout << '\n';
    return 0;
}
