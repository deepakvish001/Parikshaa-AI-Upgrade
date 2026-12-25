#include <bits/stdc++.h>
using namespace std;

// sep is a c x c table, ready and kind are in queue order; kind values are 1..c.
int lastTakeoff(int a, int b, const vector<vector<int>>& sep, const vector<int>& ready, const vector<int>& kind) {
    int n = ready.size(), c = sep.size();
    int size = (1 << (a + b)) * 2 * (c + 1);
    const int NONE = INT_MAX;
    vector<int> states(size, NONE), nxt(size, NONE);
    states[((1 << b) - 1) * (c + 1) + c] = 0;
    for (int turn = 0; turn < n; turn++) {
        int low = turn - b;
        fill(nxt.begin(), nxt.end(), NONE);
        for (int s = 0; s < size; s++) {
            if (states[s] == NONE) continue;
            int mask = s / (c + 1), last = s % (c + 1);
            int end = (low >= 0 && !(mask & 1)) ? 0 : a + b;
            for (int t = 0; t <= end; t++) {
                int i = low + t;
                if ((mask >> t & 1) || i >= n) continue;
                int y = kind[i] - 1;
                int at = ready[i];
                if (last < c) at = max(at, states[s] + sep[last][y]);
                int key = ((mask | 1 << t) >> 1) * (c + 1) + y;
                nxt[key] = min(nxt[key], at);
            }
        }
        states.swap(nxt);  // viz: turn
    }
    return *min_element(states.begin(), states.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c, a, b;
    cin >> n >> c >> a >> b;
    vector<vector<int>> sep(c, vector<int>(c));
    for (auto& row : sep)
        for (int& x : row) cin >> x;
    vector<int> ready(n), kind(n);
    for (int i = 0; i < n; i++) cin >> ready[i] >> kind[i];
    cout << lastTakeoff(a, b, sep, ready, kind) << '\n';
    return 0;
}
