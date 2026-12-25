#include <bits/stdc++.h>
using namespace std;

static bool possible(const vector<int>& pre, int k, int a, int b, int limit) {
    int n = (int)pre.size() - 1, none = n + 1;
    vector<int> trips(n + 1, none), queue(n + 1);
    trips[0] = 0;
    int head = 0, tail = 0, light = 0;
    for (int i = 1; i <= n; i++) {
        int j = i - a;
        if (j >= 0 && trips[j] < none) {
            while (tail > head && trips[queue[tail - 1]] >= trips[j]) tail--;
            queue[tail++] = j;
        }
        while (pre[i] - pre[light] > limit) light++;
        int low = max(light, i - b);
        while (tail > head && queue[head] < low) head++;
        if (tail > head) trips[i] = trips[queue[head]] + 1;
    }
    int start = 0, used = 0;
    while (start < n) {
        int end = start;
        while (end < n && end - start < b && pre[end + 1] - pre[start] <= limit) end++;
        if (end - start < a) return false;
        start = end;
        used++;
    }
    return used <= k;
}
// w holds n weights. Return the smallest strain or -1.
int lightestLimit(int n, int k, int a, int b, const vector<int>& w) {
    vector<int> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + w[i];
    if (!possible(pre, k, a, b, pre[n])) return -1;
    int lo = 1, hi = pre[n];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (possible(pre, k, a, b, mid)) hi = mid;  // viz: test
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, a, b;
    cin >> n >> k >> a >> b;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << lightestLimit(n, k, a, b, w) << '\n';
    return 0;
}
