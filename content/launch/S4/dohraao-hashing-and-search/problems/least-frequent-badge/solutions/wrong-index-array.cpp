#include <bits/stdc++.h>
using namespace std;

// Mistake: a counting array sized for small badges. Badges go up to 10^9, so cnt[b] is written
// far outside the array (undefined behaviour, in practice a crash).
static int cnt[1000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> badges(n);
    for (int i = 0; i < n; i++) {
        cin >> badges[i];
        cnt[badges[i]]++;
    }
    int best = 0, bestCount = n + 1;
    for (int b : badges) {
        if (cnt[b] < bestCount || (cnt[b] == bestCount && b < best)) {
            best = b;
            bestCount = cnt[b];
        }
    }
    cout << best << " " << bestCount << "\n";
    return 0;
}
