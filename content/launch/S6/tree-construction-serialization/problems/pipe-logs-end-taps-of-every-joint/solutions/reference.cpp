#include <bits/stdc++.h>
using namespace std;

// Return {first, last}: first[v-1] and last[v-1] belong to joint v.
pair<vector<int>, vector<int>> jointEnds(const vector<int>& walking, const vector<int>& repair) {
    int n = walking.size();
    vector<int> left(n + 1, 0), right(n + 1, 0), stack{repair[n - 1]};
    int done = n - 1;
    for (int i = n - 2; i >= 0; i--) {
        int joint = repair[i], last = 0;
        while (!stack.empty() && stack.back() == walking[done]) {
            last = stack.back();
            stack.pop_back();
            done--;
        }
        if (last) left[last] = joint;
        else right[stack.back()] = joint;
        stack.push_back(joint);
    }
    vector<int> low(n + 1, 0), high(n + 1, 0);
    for (int v : repair) {
        low[v] = left[v] ? low[left[v]] : v;
        high[v] = right[v] ? high[right[v]] : v;  // viz: ends
    }
    return {vector<int>(low.begin() + 1, low.end()), vector<int>(high.begin() + 1, high.end())};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> walking(n), repair(n);
    for (int& x : walking) cin >> x;
    for (int& x : repair) cin >> x;
    auto [low, high] = jointEnds(walking, repair);
    for (int i = 0; i < n; i++) cout << low[i] << ' ' << high[i] << '\n';
    return 0;
}
