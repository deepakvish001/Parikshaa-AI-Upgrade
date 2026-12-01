#include <bits/stdc++.h>
using namespace std;

// Worked example 2: permutations + pruning. Arrange 1..n in a row so that
// every two neighbours add up to a prime. The row starts with 1.
int n;
vector<int> row, firstRow;
vector<bool> used;
long long found, calls;

bool isPrime(int x) {
    if (x < 2) return false;
    for (int d = 2; d * d <= x; d++)
        if (x % d == 0) return false;
    return true;
}

void place(int pos) {
    calls++;
    if (pos == n) {
        found++;
        if (found == 1) firstRow = row;          // keep the first one
        return;
    }
    for (int v = 2; v <= n; v++) {
        if (used[v]) continue;
        if (!isPrime(row.back() + v)) continue; // prune: bad pair now
        used[v] = true; row.push_back(v);       // choose
        place(pos + 1);                         // explore
        row.pop_back(); used[v] = false;        // unchoose
    }
}

int main() {
    for (n = 4; n <= 10; n += 2) {
        row = {1};
        used.assign(n + 1, false);
        used[1] = true;
        found = 0; calls = 0;
        place(1);
        cout << "n = " << n << ": rows " << found << ", calls " << calls << ", first";
        for (int x : firstRow) cout << " " << x;
        cout << "\n";
    }
    return 0;
}
