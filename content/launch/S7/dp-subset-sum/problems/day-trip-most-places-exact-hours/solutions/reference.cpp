#include <bits/stdc++.h>
using namespace std;

// Return the most places whose times add up to exactly t, or -1.
int mostPlaces(int n, int t, const vector<int>& d) {
    vector<int> best(t + 1, -1);
    best[0] = 0;
    int top = 0;
    for (int x : d) {
        for (int s = min(t, top + x); s >= x; s--) {
            if (best[s - x] >= 0 && best[s - x] + 1 > best[s]) best[s] = best[s - x] + 1;
        }
        top = min(t, top + x);  // viz: place
    }
    return best[t];
}

int main() {
    int n, t;
    cin >> n >> t;
    vector<int> d(n);
    for (int& x : d) cin >> x;
    cout << mostPlaces(n, t, d) << '\n';
    return 0;
}
