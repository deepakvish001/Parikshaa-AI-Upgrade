#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int count = 1;   // the first checkpoint is always chosen
    int last = 0;    // direction of the last chosen step: 1 up, -1 down, 0 none yet
    int end = h[0];  // height of the last chosen checkpoint
    for (int i = 1; i < n; i++) {
        if (h[i] == h[i - 1]) continue;   // a flat step is neither up nor down
        int s = h[i] > h[i - 1] ? 1 : -1;
        if (s != last) {
            count++;
            last = s;
            end = h[i];   // viz: turn
        } else {
            end = h[i];   // viz: slide
        }
    }
    (void)end;
    cout << count << "\n";
    return 0;
}
