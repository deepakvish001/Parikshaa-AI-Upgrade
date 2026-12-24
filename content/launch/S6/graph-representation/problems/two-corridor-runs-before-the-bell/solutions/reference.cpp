#include <bits/stdc++.h>
using namespace std;

// corridor i joins a[i] and b[i] and takes w[i] seconds. Return the allowed rounds.
long long countRounds(int n, int t, const vector<int>& a, const vector<int>& b, const vector<int>& w) {
    vector<vector<int>> times(n + 1);
    for (size_t i = 0; i < a.size(); i++) {
        times[a[i]].push_back(w[i]);
        times[b[i]].push_back(w[i]);
    }
    long long answer = 0;
    for (int room = 1; room <= n; room++) {
        vector<int>& mine = times[room];
        sort(mine.begin(), mine.end());
        int low = 0, high = (int)mine.size() - 1;
        while (low < high) {
            if (mine[low] + mine[high] <= t) {
                answer += high - low;
                low++;  // viz: move
            } else {
                high--;  // viz: drop
            }
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<int> a(m), b(m), w(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> w[i];
    cout << countRounds(n, t, a, b, w) << '\n';
    return 0;
}
