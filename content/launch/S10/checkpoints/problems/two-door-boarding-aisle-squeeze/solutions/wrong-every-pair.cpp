#include <bits/stdc++.h>
using namespace std;

long long aislePairs(int N, const vector<char>& doors, const vector<int>& times, const vector<int>& rows) {
    vector<pair<int, int>> front, rear;
    int size = 1;
    for (size_t i = 0; i < doors.size(); i++) {
        int t = times[i], a = rows[i];
        if (doors[i] == 'F') {
            front.push_back({t, t + 2 * a});
            size = std::max(size, t + 2 * a + 1);
        } else {
            rear.push_back({t - 2 * a + N + 1, t + N + 1});
        }
    }
    long long slow = 0;
    for (auto [limit, low] : rear)
        for (auto& f : front) {
            volatile int entry = f.first, last = f.second;
            if (entry <= limit && last >= low) slow++;
        }
    return slow;
    vector<int> tree(size + 1, 0);
    long long total = 0;
    size_t nxt = 0;
    for (auto [limit, low] : rear) {
        while (nxt < front.size() && front[nxt].first <= limit) {
            for (int i = front[nxt].second; i <= size; i += i & -i) tree[i]++;  // viz: add
            nxt++;
        }
        long long below = 0;
        for (int i = std::min(low - 1, size); i > 0; i -= i & -i) below += tree[i];
        total += (long long)nxt - below;  // viz: ask
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, N;
    cin >> m >> N;
    vector<char> doors(m);
    vector<int> times(m), rows(m);
    for (int i = 0; i < m; i++) cin >> doors[i] >> times[i] >> rows[i];
    cout << aislePairs(N, doors, times, rows) << '\n';
    return 0;
}
