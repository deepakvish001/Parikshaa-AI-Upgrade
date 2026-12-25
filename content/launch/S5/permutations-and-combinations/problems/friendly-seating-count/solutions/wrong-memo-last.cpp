// Wrong: remembers the answer by (last friend, number seated) only, forgetting who is
// already seated, so different sets of friends share one stored answer.
#include <bits/stdc++.h>
using namespace std;
int n, d;
int h[16];
bool used[16];
long long memo[16][16];
long long go(int last, int placed) {
    if (placed == n) return 1;
    if (last >= 0 && memo[last][placed] >= 0) return memo[last][placed];
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (used[i] || (last >= 0 && abs(h[i] - h[last]) > d)) continue;
        used[i] = true;
        total += go(i, placed + 1);
        used[i] = false;
    }
    if (last >= 0) memo[last][placed] = total;
    return total;
}
int main() {
    cin >> n >> d;
    for (int i = 0; i < n; i++) cin >> h[i];
    memset(memo, -1, sizeof memo);
    cout << go(-1, 0) << "\n";
}
