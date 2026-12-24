#include <bits/stdc++.h>
using namespace std;

// Return the fewest presses from level s to level t, or -1.
int fewestPresses(int M, int s, int t, int a, int b, const vector<int>& broken) {
    vector<int> steps(M + 1, -1);
    vector<bool> bad(M + 1, false);
    for (int x : broken) bad[x] = true;
    steps[s] = 0;
    vector<int> order = {s};
    int v = s;
    while (v != t) {
        int pick = -1;
        for (int w : {std::min(M, v + a), std::max(0, v - b), v / 2})
            if (steps[w] == -1 && !bad[w] && (pick < 0 || abs(w - t) < abs(pick - t))) pick = w;
        if (pick < 0) break;
        steps[pick] = steps[v] + 1;
        v = pick;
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
