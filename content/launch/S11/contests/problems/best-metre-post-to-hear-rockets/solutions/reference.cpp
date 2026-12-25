#include <bits/stdc++.h>
using namespace std;

// Return {most rockets heard, smallest post that hears that many}.
pair<int, long long> bestPost(int n, long long R, const vector<long long>& x, const vector<long long>& y) {
    vector<long long> left, right;
    for (int i = 0; i < n; i++) {
        long long rest = R * R - y[i] * y[i];
        if (rest < 0) continue;
        long long w = (long long)sqrtl((long double)rest);
        while (w * w > rest) w--;
        while ((w + 1) * (w + 1) <= rest) w++;
        left.push_back(x[i] - w);
        right.push_back(x[i] + w);
    }
    sort(left.begin(), left.end());
    sort(right.begin(), right.end());
    int best = 0, gone = 0;
    long long post = 0;
    for (int k = 0; k < (int)left.size(); k++) {
        while (right[gone] < left[k]) gone++;
        int heard = k + 1 - gone;  // viz: open
        if (heard > best) {
            best = heard;
            post = left[k];
        }
    }
    return {best, post};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long R;
    cin >> n >> R;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    auto answer = bestPost(n, R, x, y);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
