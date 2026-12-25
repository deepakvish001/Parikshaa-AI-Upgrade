#include <bits/stdc++.h>
using namespace std;

// v[0] is enclosure 1. Return the largest sum, or LLONG_MIN if k stretches do not fit.
long long bestGlow(const vector<int>& v, int k, int a, int b) {
    int n = v.size();
    if ((long long)k * (a + 1) - 1 > n) return LLONG_MIN;
    const long long step = 1 << 17;
    vector<long long> pre(n + 1, 0), best(n + 1, 0), value(n + 1, 0);
    long long sumAbs = 0;
    for (int i = 0; i < n; i++) {
        pre[i + 1] = pre[i] + v[i] * step;
        sumAbs += abs(v[i]);
    }
    vector<int> window(n + 1);
    long long low = -sumAbs - 1, high = sumAbs + 1, answer = 0;
    while (low <= high) {
        long long mid = (low + high) >> 1;
        long long cost = mid * step + 1;  // viz: price
        int front = 0, back = 0;
        fill(best.begin(), best.end(), 0);
        for (int i = a; i <= n; i++) {
            int j = i - a;
            value[j] = (j ? best[j - 1] : 0) - pre[j];
            while (back > front && value[window[back - 1]] <= value[j]) back--;
            window[back++] = j;
            if (window[front] < i - b) front++;
            best[i] = max(best[i - 1], value[window[front]] + pre[i] - cost);
        }
        long long used = ((-best[n] % step) + step) % step;
        long long total = (best[n] + used) / step;
        if (used >= k) {
            answer = total + mid * k;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, a, b;
    cin >> n >> k >> a >> b;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    long long answer = bestGlow(v, k, a, b);
    if (answer == LLONG_MIN) cout << "IMPOSSIBLE\n";
    else cout << answer << '\n';
    return 0;
}
