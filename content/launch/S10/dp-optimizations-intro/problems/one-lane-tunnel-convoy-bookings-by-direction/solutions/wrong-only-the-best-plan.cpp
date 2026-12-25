#include <bits/stdc++.h>
using namespace std;

// Booking i wants [start[i], end[i]], pays pay[i] and goes in direction way[i]. Return the largest total pay.
long long bestPay(int n, int gap, const vector<int>& start, const vector<int>& end, const vector<int>& pay, const vector<int>& way) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return end[a] < end[b]; });
    vector<int> ends[2];
    vector<long long> tops[2];
    tops[0] = {0};
    tops[1] = {0};
    long long answer = 0;
    for (int i : order) {
        int w = way[i];
        long long same = tops[w][upper_bound(ends[w].begin(), ends[w].end(), start[i]) - ends[w].begin()];
        long long other = tops[1 - w][upper_bound(ends[1 - w].begin(), ends[1 - w].end(), start[i] - gap) - ends[1 - w].begin()];
        long long total = (tops[w].back() >= tops[1 - w].back() ? same : other) + pay[i];
        ends[w].push_back(end[i]);
        tops[w].push_back(max(tops[w].back(), total));  // viz: take
        answer = max(answer, total);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, gap;
    cin >> n >> gap;
    vector<int> start(n), end(n), pay(n), way(n);
    for (int i = 0; i < n; i++) cin >> start[i] >> end[i] >> pay[i] >> way[i];
    cout << bestPay(n, gap, start, end, pay, way) << '\n';
    return 0;
}
