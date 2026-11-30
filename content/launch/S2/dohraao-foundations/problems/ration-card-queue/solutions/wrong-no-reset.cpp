#include <bits/stdc++.h>
using namespace std;

int cnt[1000001];

// Wrong: the global boxes keep the counts of the earlier tests, so a card seen once before looks repeated.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        int repeated = 0;
        for (int k = 0; k < n; k++) {
            int card;
            cin >> card;
            cnt[card]++;
            if (cnt[card] == 2) repeated++;
        }
        cout << repeated << '\n';
    }
    return 0;
}
