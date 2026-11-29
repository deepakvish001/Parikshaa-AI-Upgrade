#include <bits/stdc++.h>
using namespace std;

// Wrong: walks the boxes from small to large but uses >=, so a later mark with the SAME
// count replaces the best. On a tie it prints the largest mark, not the smallest.
int main() {
    int n;
    cin >> n;
    vector<int> cnt(101, 0);
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        cnt[x]++;
    }
    int best = 0;
    for (int v = 1; v <= 100; v++) {
        if (cnt[v] >= cnt[best]) best = v;
    }
    cout << best << ' ' << cnt[best] << '\n';
    return 0;
}
