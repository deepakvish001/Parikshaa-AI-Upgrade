#include <bits/stdc++.h>
using namespace std;

// Mistake: prints the Boyer-Moore survivor without the second pass. The survivor is the
// majority only when a majority exists; with no majority it is just the last candidate standing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int cand = 0, count = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (count == 0) {
            cand = x;
            count = 1;
        } else if (x == cand) {
            count++;
        } else {
            count--;
        }
    }
    cout << cand << "\n";
    return 0;
}
