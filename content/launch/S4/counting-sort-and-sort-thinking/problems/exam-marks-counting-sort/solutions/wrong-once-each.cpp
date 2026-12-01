#include <bits/stdc++.h>
using namespace std;

// Mistake: it treats the count array like a "seen" array and prints each mark that
// occurs a single time, however many students got it, so repeated marks shrink to 1 copy.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> cnt(101, 0);
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        cnt[x]++;
    }
    bool first = true;
    for (int v = 0; v <= 100; v++) {
        if (cnt[v] > 0) {
            if (!first) cout << ' ';
            cout << v;
            first = false;
        }
    }
    cout << '\n';
    return 0;
}
