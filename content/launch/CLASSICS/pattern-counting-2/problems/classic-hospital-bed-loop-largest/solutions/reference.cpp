#include <bits/stdc++.h>
using namespace std;

// a[i] is the bed that the patient of bed i moves to. Return the largest loop size.
int largestLoop(int n, const vector<int>& a) {
    vector<bool> seen(n, false);
    int best = 0;
    for (int start = 0; start < n; start++) {
        int at = start, size = 0;
        while (!seen[at]) {
            seen[at] = true;
            size++;
            at = a[at];  // viz: hop
        }
        if (size > best) best = size;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << largestLoop(n, a) << '\n';
    return 0;
}
