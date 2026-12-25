#include <bits/stdc++.h>
using namespace std;

// w holds n weights. Return {size, start}, start counted from 1.
pair<int, int> longestLoad(int n, long long c, int h, const vector<int>& w) {
    deque<int> head;
    long long total = 0;
    int left = 0, best = 0, start = 0;
    for (int right = 0; right < n; right++) {
        total += w[right];  // viz: add
        if (w[right] <= h) {
            while (!head.empty() && w[head.back()] <= w[right]) head.pop_back();
            head.push_back(right);
        }
        while (left <= right && total - (head.empty() ? 0 : w[head.front()]) > c) {
            if (!head.empty() && head.front() == left) head.pop_front();
            total -= w[left];
            left++;
        }
        if (right - left + 1 >= best && right >= left) {
            best = right - left + 1;
            start = left + 1;
        }
    }
    return {best, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h;
    long long c;
    cin >> n >> c >> h;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    auto [size, start] = longestLoad(n, c, h, w);
    cout << size << ' ' << start << '\n';
    return 0;
}
