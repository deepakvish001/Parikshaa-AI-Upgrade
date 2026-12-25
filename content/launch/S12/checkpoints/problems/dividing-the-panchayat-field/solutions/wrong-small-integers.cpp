#include <bits/stdc++.h>
using namespace std;

long long countCuts(const vector<long long>& x, const vector<long long>& y, long long d) {
    int n = x.size();
    vector<long long> px(2 * n), py(2 * n), pre(2 * n, 0);
    for (int k = 0; k < 2 * n; k++) px[k] = x[k % n] - x[0], py[k] = y[k % n] - y[0];
    for (int k = 0; k + 1 < 2 * n; k++) pre[k + 1] = pre[k] + (int)px[k] * (int)py[k + 1] - (int)py[k] * (int)px[k + 1];
    long long total = pre[n], low = total - 2 * d, high = total + 2 * d, count = 0;
    int start = 0, end = 0;
    for (int i = 0; i < n; i++) {
        int last = i + n - 1;
        auto twice = [&](int j) { return 2 * (pre[j] - pre[i] + px[j] * py[i] - py[j] * px[i]); };
        start = std::max(start, i + 2);
        while (start < last && twice(start) < low) start++;
        end = std::max(end, start);
        while (end < last && twice(end) <= high) end++;
        count += end - start;  // viz: block
    }
    return count / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countCuts(x, y, d) << '\n';
    return 0;
}
