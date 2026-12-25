#include <bits/stdc++.h>
using namespace std;

// corners: counter-clockwise. Return twice the area of the smallest room.
long long bestSmallestRoom(const vector<pair<long long, long long>>& corners) {
    int n = corners.size();
    vector<long long> vx(3 * n), vy(3 * n), pre(3 * n, 0), size(2 * n);
    vector<int> end(2 * n), window(2 * n);
    for (int i = 0; i < 3 * n; i++) {
        vx[i] = corners[i % n].first - corners[0].first;
        vy[i] = corners[i % n].second - corners[0].second;
    }
    for (int i = 0; i + 1 < 3 * n; i++) pre[i + 1] = pre[i] + vx[i] * vy[i + 1] - vy[i] * vx[i + 1];
    long long total = pre[n];
    auto possible = [&](long long need) {
        int j = 0;
        for (int i = 0; i < 2 * n; i++) {
            if (j <= i) j = i + 1;
            long long cap;
            while ((cap = pre[j] - pre[i] + vx[j] * vy[i] - vy[j] * vx[i]) < need) j++;
            end[i] = j;
            size[i] = cap;
        }
        int head = 0, tail = 0, k = 0;
        for (int i = 0; i < n; i++) {
            while (k < 2 * n && end[k] <= i + n && end[k] <= n) {
                while (tail > head && size[window[tail - 1]] >= size[k]) tail--;
                window[tail++] = k++;
            }
            while (tail > head && window[head] < end[i]) head++;
            if (tail > head && size[i] + size[window[head]] <= total - need) return true;
        }
        return false;
    };
    long long low = 1, high = total / 3;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        if (possible(mid)) {
            low = mid;  // viz: up
        } else {
            high = mid - 1;  // viz: down
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> corners(n);
    for (auto& c : corners) cin >> c.first >> c.second;
    cout << bestSmallestRoom(corners) << '\n';
    return 0;
}
