#include <bits/stdc++.h>
using namespace std;

// c[i] is the number of pawns in tray i + 1. Return the number of seconds.
long long secondsToRest(long long s, const vector<int>& c) {
    int n = c.size();
    vector<int> now = c;
    for (long long seconds = 0; n > 0; seconds++) {
        bool moved = false, had = now[0] < s;
        for (int i = 0; i + 1 < n; i++) {
            bool free = had;
            had = now[i + 1] < s;
            if (free && now[i + 1] > 0) {
                now[i]++;
                now[i + 1]--;
                moved = true;
            }
        }
        if (!moved) return seconds;
    }
    vector<long long> room(n + 1, 0), have(n + 1, 0);
    for (int i = 0; i < n; i++) {
        room[i + 1] = room[i] + s - c[i];
        have[i + 1] = have[i] + c[i];
    }
    // the walk from gate i to gate j is late at time t when need[i] + t < value[j]
    vector<long long> left(n), right(n), needLeft(n), needRight(n);
    for (int i = 0; i < n; i++) {
        long long goal = min(room[i], have[n] - have[i]);
        left[i] = room[i] - i;
        right[i] = i - have[i];
        needLeft[i] = left[i] - goal;
        needRight[i] = right[i] - goal;
    }
    vector<int> window(n + 1);
    auto late = [&](long long t, const vector<long long>& value, const vector<long long>& need, int from, int to, int step) {
        int head = 0, tail = 0;
        for (int i = from; i != to; i += step) {
            while (tail > head && value[window[tail - 1]] <= value[i]) tail--;
            window[tail++] = i;
            if ((long long)(i - window[head]) * step > t) head++;
            if (value[window[head]] > need[i] + t) return true;
        }
        return false;
    };
    long long far = 0, top = -4e18;
    for (int i = 1; i < n; i++) {
        top = max(top, left[i]);
        far = max(far, top - needLeft[i]);  // viz: gate
    }
    top = -4e18;
    for (int i = n - 1; i > 0; i--) {
        top = max(top, right[i]);
        far = max(far, top - needRight[i]);
    }
    if (far >= n) return far;
    long long low = 0, high = far;
    while (low < high) {
        long long mid = (low + high) / 2;
        if (late(mid, left, needLeft, 1, n, 1) || late(mid, right, needRight, n - 1, 0, -1)) low = mid + 1;
        else high = mid;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    cin >> n >> s;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << secondsToRest(s, c) << '\n';
    return 0;
}
