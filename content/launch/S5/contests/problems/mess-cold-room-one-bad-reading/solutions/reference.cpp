#include <bits/stdc++.h>
using namespace std;

// return the number of runs that are safe after striking at most one reading
long long safeRuns(int n, int D, const vector<int>& temp) {
    priority_queue<pair<int, int>> high, low;  // {value, place} and {-value, place}
    int left = 0;
    long long count_runs = 0;
    auto two = [&](priority_queue<pair<int, int>>& heap) {
        while (heap.top().second < left) heap.pop();
        pair<int, int> first = heap.top();
        heap.pop();
        while (heap.top().second < left) heap.pop();
        int second = heap.top().first;
        heap.push(first);
        return make_pair(first.first, second);
    };
    for (int right = 0; right < n; right++) {
        high.push({temp[right], right});
        low.push({-temp[right], right});
        while (right - left + 1 > 2) {
            auto [a, b] = two(high);
            auto [c, d] = two(low);
            if (b + c <= D || a + d <= D) break;
            left++;  // viz: cut
        }
        count_runs += right - left + 1;  // viz: add
    }
    return count_runs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D;
    cin >> n >> D;
    vector<int> temp(n);
    for (int& x : temp) cin >> x;
    cout << safeRuns(n, D, temp) << '\n';
    return 0;
}
