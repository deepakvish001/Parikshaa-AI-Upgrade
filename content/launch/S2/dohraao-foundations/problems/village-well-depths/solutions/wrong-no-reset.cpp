#include <bits/stdc++.h>
using namespace std;

// Wrong: the count array is never reset, so the wells of earlier tests
// are still in it and pair up with the wells of later tests.
int cnt[1000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long d;
        cin >> n >> d;
        long long ans = 0;
        for (int k = 0; k < n; k++) {
            int x;
            cin >> x;
            long long need = d - x;
            if (need >= 0 && need <= 1000000) ans += cnt[need];
            cnt[x]++;
        }
        cout << ans << '\n';
    }
    return 0;
}
