#include <bits/stdc++.h>
using namespace std;

// Wrong: uses >= when looking for the busiest hour, so a later hour with the same count replaces the
// earlier one, and a tie ends on the largest hour instead of the smallest.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int cnt[24] = {0};
    for (int k = 0; k < n; k++) {
        int s, e;
        cin >> s >> e;
        for (int h = s; h <= e; h++) cnt[h]++;
    }
    int best = 0, empty = 0;
    for (int h = 0; h < 24; h++) {
        if (cnt[h] >= cnt[best]) best = h;
        if (cnt[h] == 0) empty++;
    }
    for (int h = 0; h < 24; h++) cout << cnt[h] << (h == 23 ? '\n' : ' ');
    cout << best << '\n' << empty << '\n';
    return 0;
}
