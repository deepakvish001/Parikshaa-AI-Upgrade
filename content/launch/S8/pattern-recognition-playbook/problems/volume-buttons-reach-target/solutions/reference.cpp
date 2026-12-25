#include <bits/stdc++.h>
using namespace std;

// Return the fewest presses from level s to level t, or -1.
int fewestPresses(int M, int s, int t, int a, int b, const vector<int>& broken) {
    vector<int> steps(M + 1, -1);
    vector<bool> bad(M + 1, false);
    for (int x : broken) bad[x] = true;
    steps[s] = 0;
    vector<int> order = {s};
    for (size_t head = 0; head < order.size(); head++) {
        int v = order[head];
        if (v == t) break;
        for (int w : {std::min(M, v + a), std::max(0, v - b), v / 2}) {
            if (steps[w] == -1 && !bad[w]) {
                steps[w] = steps[v] + 1;  // viz: reach
                order.push_back(w);
            }
        }
    }
    return steps[t];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int M, s, t, a, b, c;
    cin >> M >> s >> t >> a >> b >> c;
    vector<int> broken(c);
    for (int& x : broken) cin >> x;
    cout << fewestPresses(M, s, t, a, b, broken) << '\n';
    return 0;
}
