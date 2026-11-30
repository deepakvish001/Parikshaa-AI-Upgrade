#include <bits/stdc++.h>
using namespace std;

// Wrong: dense ranking. Rank = 1 + the number of DIFFERENT marks above,
// so 100 78 78 65 gives 1 2 2 3 instead of 1 2 2 4.
int main() {
    int n;
    cin >> n;
    vector<int> marks(n);
    vector<int> cnt(102, 0);
    for (int k = 0; k < n; k++) {
        cin >> marks[k];
        cnt[marks[k]]++;
    }
    vector<int> distinctAbove(102, 0);
    for (int v = 99; v >= 0; v--) distinctAbove[v] = distinctAbove[v + 1] + (cnt[v + 1] > 0 ? 1 : 0);
    for (int k = 0; k < n; k++) {
        if (k > 0) cout << ' ';
        cout << 1 + distinctAbove[marks[k]];
    }
    cout << '\n';
    return 0;
}
