#include <bits/stdc++.h>
using namespace std;

vector<int> seenLengths(const vector<long long>& x1, const vector<long long>& y1, const vector<long long>& x2, const vector<long long>& y2) {
    int n = x1.size();
    vector<array<long long, 3>> events;
    for (int i = 0; i < n; i++) {
        events.push_back({x1[i], 1, i});
        events.push_back({x2[i], 0, i});
    }
    sort(events.begin(), events.end());
    vector<int> seen(n, 0), order;
    long long last = 0;
    for (auto& e : events) {
        long long x = e[0];
        int starts = e[1], i = e[2];
        if (!order.empty()) seen[order.back()] += x - last;  // viz: stretch
        last = x;
        long long px = starts ? x1[i] : x2[i], py = starts ? y1[i] : y2[i];
        int lo = 0, hi = order.size();
        while (lo < hi) {
            int mid = (lo + hi) / 2, j = order[mid];
            int turn = (int)(x2[j] - x1[j]) * (int)(py - y1[j]) - (int)(y2[j] - y1[j]) * (int)(px - x1[j]);
            if (turn > 0) lo = mid + 1;
            else hi = mid;
        }
        if (starts) order.insert(order.begin() + lo, i);
        else order.erase(order.begin() + lo);
    }
    return seen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x1(n), y1(n), x2(n), y2(n);
    for (int i = 0; i < n; i++) cin >> x1[i] >> y1[i] >> x2[i] >> y2[i];
    for (int value : seenLengths(x1, y1, x2, y2)) cout << value << ' ';
    cout << '\n';
    return 0;
}
