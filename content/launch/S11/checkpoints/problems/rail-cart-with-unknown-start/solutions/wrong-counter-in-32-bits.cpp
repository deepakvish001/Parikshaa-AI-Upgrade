#include <bits/stdc++.h>
using namespace std;

// d is the list of commands. Return the number of settled blocks.
long long countSettled(int n, long long W, const vector<long long>& d) {
    vector<long long> walk(n + 1, 0);
    for (int i = 0; i < n; i++) walk[i + 1] = walk[i] + d[i];
    deque<int> high = {0}, low = {0};
    int left = 0;
    long long answer = 0;
    for (int r = 1; r <= n; r++) {
        long long x = walk[r];
        while (!high.empty() && walk[high.back()] <= x) high.pop_back();
        high.push_back(r);
        while (!low.empty() && walk[low.back()] >= x) low.pop_back();
        low.push_back(r);
        while (walk[high.front()] - walk[low.front()] >= W) {
            left++;  // viz: shrink
            if (high.front() < left) high.pop_front();
            if (low.front() < left) low.pop_front();
        }
        answer += left;  // viz: add
    }
    return (int)(unsigned)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long W;
    cin >> n >> W;
    vector<long long> d(n);
    for (auto& x : d) cin >> x;
    cout << countSettled(n, W, d) << '\n';
    return 0;
}
