#include <bits/stdc++.h>
using namespace std;

// shelves[i][j] is the value on shelf i of aisle j. Return the largest total.
long long bestGather(const vector<vector<int>>& shelves, int k) {
    int n = shelves.size(), m = shelves[0].size();
    const long long low = -1000000000000000LL;
    vector<long long> best(n, low), run(n + 1, 0), key(n);
    vector<int> window(n);
    best[0] = 0;
    for (int j = 0; j < m; j++) {
        for (int i = 0; i < n; i++) run[i + 1] = run[i] + shelves[i][j];
        vector<long long> next(n, low);
        for (int down = 0; down < 2; down++) {
            for (int i = 0; i < n; i++) key[i] = down ? best[i] - run[i] : best[i] + run[i + 1];
            int head = 0, tail = 0;
            for (int step = 0; step < n; step++) {
                int leave = down ? step : n - 1 - step;
                while (tail > head && key[window[tail - 1]] <= key[leave]) tail--;
                window[tail++] = leave;
                if (abs(leave - window[head]) > k) head++;
                long long value = key[window[head]] + (down ? run[leave + 1] : -run[leave]);
                if (value > next[leave]) next[leave] = value;  // viz: leave
            }
        }
        best = next;
    }
    return best[n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<vector<int>> shelves(n, vector<int>(m));
    for (auto& row : shelves)
        for (int& x : row) cin >> x;
    cout << bestGather(shelves, k) << '\n';
    return 0;
}
