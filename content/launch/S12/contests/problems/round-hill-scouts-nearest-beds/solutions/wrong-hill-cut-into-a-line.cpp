#include <bits/stdc++.h>
using namespace std;

static bool fits(int n, int d, const vector<long long>& have, const vector<long long>& room) {
    int width = n - 2 * d - 1;
    if (width <= 0) return true;
    vector<pair<long long, int>> window(3 * n + 1);
    int head = 0, tail = 0;
    for (int r = n; r < 2 * n + width - 1; r++) {
        if (r < 2 * n) {
            long long start = have[r] - room[r - d];
            while (tail > head && window[tail - 1].first >= start) tail--;
            window[tail++] = {start, r};
        }
        while (window[head].second <= r - width) head++;
        long long lack = r < 2 * n ? have[r + 1] - room[min(r + d + 1, 2 * n)] - (window[head].first + room[window[head].second - d] - room[max(window[head].second - d, n)]) : 0;
        if (lack > 0) return false;
    }
    return true;
}

int shortestWalk(int n, const vector<int>& scouts, const vector<int>& beds) {
    vector<long long> have(3 * n + 1, 0), room(3 * n + 1, 0);
    for (int i = 0; i < 3 * n; i++) {
        have[i + 1] = have[i] + scouts[i % n];
        room[i + 1] = room[i] + beds[i % n];
    }
    if (have[n] > room[n]) return -1;
    int low = 0, high = n / 2;
    while (low < high) {
        int mid = (low + high) / 2;
        if (fits(n, mid, have, room)) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> scouts(n), beds(n);
    for (int& x : scouts) cin >> x;
    for (int& x : beds) cin >> x;
    cout << shortestWalk(n, scouts, beds) << '\n';
    return 0;
}
