#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int run = 0, best = 0;
    for (int i = 0; i < n; i++) {
        int baskets;
        cin >> baskets;
        run = baskets >= k ? run + 1 : 0;  // viz: day
        if (run > best) best = run;
    }
    cout << best << '\n';
    return 0;
}
