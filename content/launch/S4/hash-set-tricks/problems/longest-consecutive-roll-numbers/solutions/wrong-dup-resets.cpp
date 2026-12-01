#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    sort(a.begin(), a.end());
    int best = 1, cur = 1;
    for (int i = 1; i < n; i++) {
        // Mistake: a repeat (a[i] == a[i - 1]) falls into the else branch and restarts the run.
        if (a[i] == a[i - 1] + 1) cur++;
        else cur = 1;
        best = max(best, cur);
    }
    cout << best << "\n";
    return 0;
}
