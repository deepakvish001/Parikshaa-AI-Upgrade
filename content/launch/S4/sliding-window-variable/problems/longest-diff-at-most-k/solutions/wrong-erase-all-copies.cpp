#include <bits/stdc++.h>
using namespace std;

// Bug: keeps the window in a multiset, but removes the reading that leaves with ms.erase(value).
// That erases EVERY copy of the value, including copies still inside the window, so the window
// looks steadier than it is and the answer comes out too long. ms.erase(ms.find(value)) is right.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    multiset<int> ms;
    int best = 0, left = 0;
    for (int right = 0; right < n; right++) {
        ms.insert(t[right]);
        while (*ms.rbegin() - *ms.begin() > k) {
            ms.erase(t[left]);
            left++;
        }
        best = max(best, right - left + 1);
    }
    cout << best << '\n';
    return 0;
}
