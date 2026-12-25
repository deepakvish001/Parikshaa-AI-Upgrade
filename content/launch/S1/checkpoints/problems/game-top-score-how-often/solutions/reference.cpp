#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, best, times = 1;
    cin >> n >> best;
    for (int i = 1; i < n; i++) {
        int s;
        cin >> s;
        if (s > best) {  // viz: see
            best = s;
            times = 1;
        } else if (s == best) times++;
    }
    cout << best << ' ' << times << '\n';
    return 0;
}
