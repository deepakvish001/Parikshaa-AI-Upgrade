#include <bits/stdc++.h>
using namespace std;

// Tempting greedy: take a checkpoint as soon as it continues the zigzag from the last TAKEN one,
// and never replace a taken checkpoint. On 1 5 7 6 it takes 1 and 5, then 7 is not lower than 5
// and 6 is not lower than 5 either, so it stops at 2 instead of 1 7 6 = 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int count = 1, last = 0, end = h[0];
    for (int i = 1; i < n; i++) {
        if (h[i] == end) continue;
        int s = h[i] > end ? 1 : -1;
        if (s != last) {
            count++;
            last = s;
            end = h[i];
        }
    }
    cout << count << "\n";
    return 0;
}
