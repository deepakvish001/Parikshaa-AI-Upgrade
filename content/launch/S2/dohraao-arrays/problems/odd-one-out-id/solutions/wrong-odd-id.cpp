#include <bits/stdc++.h>
using namespace std;

// Wrong: tests whether the badge number itself is odd (badge % 2 == 1) instead of whether its count
// is odd (cnt[badge] % 2 == 1). It prints the smallest odd badge that was scanned, which is usually
// one of the pairs.
int cnt[1000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    for (int k = 0; k < n; k++) {
        int badge;
        cin >> badge;
        cnt[badge]++;
    }
    for (int badge = 1; badge <= 1000000; badge++) {
        if (cnt[badge] > 0 && badge % 2 == 1) {
            cout << badge << '\n';
            return 0;
        }
    }
    return 0;
}
