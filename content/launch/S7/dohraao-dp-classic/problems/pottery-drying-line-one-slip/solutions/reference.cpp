#include <bits/stdc++.h>
using namespace std;

int mostPots(const vector<int>& h) {
    int n = h.size(), best = 0;
    vector<int> clean(n, 1), used(n, 1);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (h[j] < h[i]) {
                clean[i] = max(clean[i], clean[j] + 1);
                used[i] = max(used[i], used[j] + 1);
            } else {
                used[i] = max(used[i], clean[j] + 1);
            }
        }
        best = max({best, clean[i], used[i]});  // viz: pot
    }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << mostPots(h) << '\n';
    return 0;
}
