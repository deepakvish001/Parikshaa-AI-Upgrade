#include <bits/stdc++.h>
using namespace std;

// Return the fewest swaps, or -1.
int minSwaps(int n, const vector<int>& front, const vector<int>& back) {
    const int INF = 1000000000;
    int keep = 0, swapped = 1;
    for (int i = 1; i < n; i++) {
        int newKeep = INF, newSwap = INF;
        if (front[i] >= front[i - 1] && back[i] >= back[i - 1]) {
            newKeep = keep;
            newSwap = swapped + 1;
        }
        if (front[i] >= back[i - 1] && back[i] >= front[i - 1]) {
            if (swapped < newKeep) newKeep = swapped;
            if (keep + 1 < newSwap) newSwap = keep + 1;
        }
        keep = newKeep, swapped = newSwap;  // viz: place
    }
    int best = keep < swapped ? keep : swapped;
    return best < INF ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> front(n), back(n);
    for (int& x : front) cin >> x;
    for (int& x : back) cin >> x;
    cout << minSwaps(n, front, back) << '\n';
    return 0;
}
