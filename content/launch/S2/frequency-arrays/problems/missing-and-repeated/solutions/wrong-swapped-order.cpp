#include <bits/stdc++.h>
using namespace std;

// Wrong: finds both numbers correctly, but prints the missing one first. The output must be
// the repeated number, then the missing one.
int main() {
    int n;
    cin >> n;
    vector<int> a(n), cnt(n + 1, 0);
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        cnt[a[i]]++;
    }
    int repeated = 0, missing = 0;
    for (int v = 1; v <= n; v++) {
        if (cnt[v] == 2) repeated = v;
        else if (cnt[v] == 0) missing = v;
    }
    cout << missing << ' ' << repeated << '\n';
    return 0;
}
