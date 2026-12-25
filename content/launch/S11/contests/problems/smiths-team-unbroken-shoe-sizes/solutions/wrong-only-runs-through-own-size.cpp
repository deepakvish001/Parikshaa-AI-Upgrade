#include <bits/stdc++.h>
using namespace std;

// boss[i] and size[i] for smiths i = 1..n (boss[1] is 0). Return the n answers.
vector<int> longestRuns(int n, const vector<int>& boss, const vector<int>& size) {
    vector<unordered_map<int, int>> runs(n + 1);
    vector<int> best(n + 1, 1), answer(n);
    for (int i = 1; i <= n; i++) runs[i][size[i]] = 1;
    for (int i = n; i >= 1; i--) {
        answer[i - 1] = best[i];  // viz: done
        int p = boss[i];
        if (p == 0) continue;
        if (runs[i].size() > runs[p].size()) runs[i].swap(runs[p]);
        unordered_map<int, int>& big = runs[p];
        int top = max(best[p], best[i]);
        for (const auto& entry : runs[i]) {
            int x = entry.first;
            if (big.count(x)) continue;
            auto a = big.find(x - 1);
            auto b = big.find(x + 1);
            int left = a == big.end() ? 0 : a->second;
            int right = b == big.end() ? 0 : b->second;
            int length = left + right + 1;
            big[x] = length;
            big[x - left] = length;
            big[x + right] = length;
            if (x - left <= size[p] && size[p] <= x + right) top = max(top, length);
        }
        best[p] = top;
        unordered_map<int, int>().swap(runs[i]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> boss(n + 1, 0), size(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> boss[i];
    for (int i = 1; i <= n; i++) cin >> size[i];
    vector<int> answer = longestRuns(n, boss, size);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
