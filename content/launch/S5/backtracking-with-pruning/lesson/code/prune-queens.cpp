#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> colOf;
long long calls, solutions;

bool safeWithEarlier(int r) {          // does the queen in row r clash with rows 0..r-1?
    for (int i = 0; i < r; i++)
        if (colOf[i] == colOf[r] || abs(colOf[i] - colOf[r]) == r - i) return false;
    return true;
}

// No pruning: fill every row, check the whole board only at the end.
void late(int r) {
    calls++;
    if (r == n) {
        bool ok = true;
        for (int i = 1; i < n && ok; i++) ok = safeWithEarlier(i);
        if (ok) solutions++;
        return;
    }
    for (int c = 0; c < n; c++) {
        colOf[r] = c;
        late(r + 1);
    }
}

// Pruning: check the new queen at once, and never enter a bad branch.
void early(int r) {
    calls++;
    if (r == n) {
        solutions++;
        return;
    }
    for (int c = 0; c < n; c++) {
        colOf[r] = c;
        if (!safeWithEarlier(r)) continue;   // cut the whole subtree here
        early(r + 1);
    }
}

int main() {
    cout << "n  solutions  calls(no pruning)  calls(pruning)\n";
    for (n = 4; n <= 7; n++) {
        colOf.assign(n, 0);
        calls = solutions = 0;
        late(0);
        long long a = calls, s = solutions;
        calls = solutions = 0;
        early(0);
        cout << n << "  " << s << "  " << a << "  " << calls << "\n";
    }
    return 0;
}
