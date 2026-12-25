#include <bits/stdc++.h>
using namespace std;

// Next halt of the walk from x, or -1 if the walk has to stop there.
static int jumpFrom(const vector<int>& step, int x, bool forward) {
    if (x < 0) return -1;
    int n = step.size();
    int y = (x + step[x]) % n;
    if (y < 0) return -1;
    if (y == x || step[y] == 0 || (step[y] > 0) != forward) return -1;
    return y;
}
bool hasOneWayLoop(vector<int>& step) {
    int n = step.size();
    for (int i = 0; i < n; i++) {
        if (step[i] == 0) continue;
        bool forward = step[i] > 0;
        int slow = i, fast = i;
        while (true) {
            slow = jumpFrom(step, slow, forward), fast = jumpFrom(step, jumpFrom(step, fast, forward), forward);  // viz: move
            if (slow < 0 || fast < 0) break;
            if (slow == fast) return true;
        }
        int x = i;
        while (step[x] != 0 && (step[x] > 0) == forward) {
            int y = ((x + step[x]) % n + n) % n;
            step[x] = 0, x = y;  // viz: wipe
        }
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> step(n);
        for (int& s : step) cin >> s;
        cout << (hasOneWayLoop(step) ? "YES" : "NO") << '\n';
    }
    return 0;
}
