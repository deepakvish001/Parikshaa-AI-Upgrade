#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    // The window is t[left..right]. maxd holds positions whose readings go down from front to back,
    // so t[maxd.front()] is the window's highest reading; mind goes up, so t[mind.front()] is the lowest.
    deque<int> maxd, mind;
    int best = 0, left = 0;
    for (int right = 0; right < n; right++) {
        int v = t[right];
        while (!maxd.empty() && t[maxd.back()] <= v) maxd.pop_back();
        maxd.push_back(right);
        while (!mind.empty() && t[mind.back()] >= v) mind.pop_back();
        mind.push_back(right);
        while (t[maxd.front()] - t[mind.front()] > k) {
            left++;   // viz: shrink
            if (maxd.front() < left) maxd.pop_front();
            if (mind.front() < left) mind.pop_front();
        }
        best = max(best, right - left + 1);   // viz: grow
    }
    cout << best << '\n';
    return 0;
}
