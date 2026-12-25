#include <bits/stdc++.h>
using namespace std;

// Return {the number of days in the longest possible run, its first day}.
pair<int, int> longestRun(const vector<int>& c, int m, long long budget) {
    int n = c.size();
    vector<long long> before(n + 1, 0);
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + c[i];
    deque<pair<long long, int>> blocks;
    int left = 0, best = 0, first = 0;
    for (int right = 0; right < n; right++) {
        int start = right - m + 1;
        if (start >= 0) {
            long long saved = before[right + 1] - before[start];
            while (!blocks.empty() && blocks.back().first <= saved) blocks.pop_back();
            blocks.push_back({saved, start});  // viz: block
        }
        while (!blocks.empty() && blocks.front().second < left) blocks.pop_front();
        while (right - left + 1 > m && before[right + 1] - before[left] - blocks.front().first > budget) {
            left++;  // viz: shrink
            while (blocks.front().second < left) blocks.pop_front();
        }
        if (right - left + 1 > best) {
            best = right - left + 1, first = left + 1;  // viz: best
        }
    }
    return {best, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long budget;
    cin >> n >> m >> budget;
    vector<int> c(n);
    for (int& v : c) cin >> v;
    pair<int, int> answer = longestRun(c, m, budget);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
