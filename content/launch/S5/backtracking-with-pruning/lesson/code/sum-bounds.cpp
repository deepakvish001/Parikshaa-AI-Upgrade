#include <bits/stdc++.h>
using namespace std;

vector<int> a = {9, 8, 7, 6, 5, 4, 3, 2, 1};   // sorted, biggest first
int target = 20;
vector<int> suffix;                            // suffix[i] = a[i] + a[i+1] + ... + a[n-1]
long long calls, ways;

// mode 0: no pruning. mode 1: stop when the sum is too big.
// mode 2: also stop when even taking everything left cannot reach the target.
void pick(int i, int sum, int mode) {
    calls++;
    if (mode >= 1 && sum > target) return;                  // too big already
    if (mode >= 2 && sum + suffix[i] < target) return;      // can never reach it
    if (i == (int)a.size()) {
        if (sum == target) ways++;
        return;
    }
    pick(i + 1, sum + a[i], mode);   // take a[i]
    pick(i + 1, sum, mode);          // leave a[i]
}

int main() {
    int n = a.size();
    suffix.assign(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + a[i];
    const char* names[3] = {"no pruning", "too big", "too big + too small"};
    for (int mode = 0; mode < 3; mode++) {
        calls = ways = 0;
        pick(0, 0, mode);
        cout << names[mode] << ": " << ways << " ways, " << calls << " calls\n";
    }
    return 0;
}
