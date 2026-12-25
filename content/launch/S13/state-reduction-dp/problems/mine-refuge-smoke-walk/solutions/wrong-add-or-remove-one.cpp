#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> up(n + 1, 0), crew(n + 1), cost(n + 1);
    for (int i = 2; i <= n; i++) cin >> up[i];
    for (int i = 1; i <= n; i++) cin >> crew[i];
    for (int i = 1; i <= n; i++) cin >> cost[i];
    vector<char> open(n + 1, 0);
    auto bill = [&]() {
        vector<int> away(n + 1, 1000000);
        long long total = 0;
        for (int i = 1; i <= n; i++)
            if (open[i]) away[i] = 0, total += cost[i];
        for (int i = n; i > 1; i--) away[up[i]] = min(away[up[i]], away[i] + 1);
        for (int i = 2; i <= n; i++) away[i] = min(away[i], away[up[i]] + 1);
        for (int i = 1; i <= n; i++) total += (long long)crew[i] * away[i] * away[i];
        return total;
    };
    if (n > 200) {
        for (int i = 1; i <= n; i++) open[i] = 1;
        cout << bill() << '\n';
        return 0;
    }
    long long best = LLONG_MAX;
    while (true) {
        int pick = 0;
        for (int i = 1; i <= n; i++) {
            open[i] ^= 1;
            long long now = bill();
            if (now < best) best = now, pick = i;
            open[i] ^= 1;
        }
        if (pick == 0) break;
        open[pick] ^= 1;
    }
    cout << best << '\n';
}
