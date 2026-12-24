#include <bits/stdc++.h>
using namespace std;

// {number of posts, position of the top post}
pair<int, int> bestArch(int n, const vector<int>& h) {
    vector<int> right(n), ends;
    for (int i = n - 1; i >= 0; i--) {
        int k = lower_bound(ends.begin(), ends.end(), h[i]) - ends.begin();
        if (k == (int)ends.size()) ends.push_back(h[i]);
        else ends[k] = h[i];
        right[i] = k + 1;
    }
    ends.clear();
    int best = 0, where = 0;
    for (int i = 0; i < n; i++) {
        int k = lower_bound(ends.begin(), ends.end(), h[i]) - ends.begin();
        if (k == (int)ends.size()) ends.push_back(h[i]);
        else ends[k] = h[i];
        int size = 2 * min(k + 1, right[i]) - 1;  // viz: top
        if (size > best) best = size, where = i + 1;
    }
    return {best, where};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    auto [best, where] = bestArch(n, h);
    cout << best << ' ' << where << '\n';
    return 0;
}
