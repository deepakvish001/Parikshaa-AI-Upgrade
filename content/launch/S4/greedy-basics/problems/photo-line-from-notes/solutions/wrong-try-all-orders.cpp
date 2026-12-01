#include <bits/stdc++.h>
using namespace std;

// Correct but far too slow: tries every order of the n people with next_permutation and
// checks the notes in O(n^2) each time. n! orders: already about 6 * 10^9 for n = 13.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n), k(n);
    for (int p = 0; p < n; p++) cin >> h[p] >> k[p];
    vector<int> line(n);
    iota(line.begin(), line.end(), 0);
    do {
        bool ok = true;
        for (int j = 0; j < n && ok; j++) {
            int front = 0;
            for (int t = 0; t < j; t++)
                if (h[line[t]] >= h[line[j]]) front++;
            if (front != k[line[j]]) ok = false;
        }
        if (ok) {
            for (int j = 0; j < n; j++) cout << (j ? " " : "") << line[j] + 1;
            cout << "\n";
            return 0;
        }
    } while (next_permutation(line.begin(), line.end()));
    return 0;
}
