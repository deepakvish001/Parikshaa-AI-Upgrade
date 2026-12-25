#include <bits/stdc++.h>
using namespace std;

// use[0..n-1]. Return {length, first hour counted from 1}.
pair<int, int> longestRun(int n, int k, long long budget, const vector<int>& use) {
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + use[i];
    auto block = [&](int s) { return pre[s + k] - pre[s]; };
    deque<int> starts;
    int left = 0, best = 0, first = 0;
    for (int right = 0; right < n; right++) {
        int s = right - k + 1;
        if (s >= 0) {
            while (!starts.empty() && block(starts.back()) <= block(s)) starts.pop_back();
            starts.push_back(s);
        }
        while (right - left + 1 > k) {
            while (starts.front() < left) starts.pop_front();
            if (pre[right + 1] - pre[left] - block(starts.front()) <= budget) break;
            left++;
        }
        if (right - left + 1 > best) {  // viz: hour
            best = right - left + 1;
            first = left + 1;
        }
    }
    return {best, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long budget;
    cin >> n >> k >> budget;
    vector<int> use(n);
    for (int& x : use) cin >> x;
    auto [length, first] = longestRun(n, k, budget, use);
    cout << length << ' ' << first << '\n';
    return 0;
}
