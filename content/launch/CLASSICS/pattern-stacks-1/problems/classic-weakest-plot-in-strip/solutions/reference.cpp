#include <bits/stdc++.h>
using namespace std;

// moisture[i] is the moisture of plot i. Return the best score for width 1, 2, ..., n.
vector<int> bestStrips(const vector<int>& moisture) {
    int n = moisture.size();
    vector<int> best(n + 1, 0);
    vector<int> stack;
    for (int i = 0; i <= n; i++) {
        int now = i < n ? moisture[i] : 0;
        while (!stack.empty() && moisture[stack.back()] >= now) {
            int plot = stack.back();
            stack.pop_back();
            int left = stack.empty() ? -1 : stack.back();
            int width = i - left - 1;
            best[width] = std::max(best[width], moisture[plot]);  // viz: pop
        }
        if (i < n) {
            stack.push_back(i);  // viz: push
        }
    }
    for (int width = n - 1; width >= 1; width--) best[width] = std::max(best[width], best[width + 1]);
    return vector<int>(best.begin() + 1, best.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> moisture(n);
    for (int i = 0; i < n; i++) cin >> moisture[i];
    vector<int> answer = bestStrips(moisture);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
