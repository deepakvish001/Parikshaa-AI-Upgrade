#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);   // p[i]: token of the passenger at position i + 1
    for (int i = 0; i < n; i++) cin >> p[i];
    // A negative p[i] means "this passenger is already in a cycle we walked" (the sign is the mark).
    int cycles = 0;
    for (int i = 0; i < n; i++) {
        if (p[i] < 0) continue;
        int j = i;
        while (p[j] > 0) {
            int nxt = p[j] - 1;   // the 0-based position where this passenger belongs
            p[j] = -p[j];   // viz: walk
            j = nxt;
        }
        cycles++;   // viz: cycle
    }
    // Each cycle of length L needs L - 1 swaps, so the total is n - cycles.
    cout << n - cycles << "\n";
    return 0;
}
