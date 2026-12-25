#include <bits/stdc++.h>
using namespace std;

// Return {length, start} with posts numbered from 1.
pair<int, int> longestRun(long long B, const vector<int>& x, const vector<int>& w, const vector<int>& f) {
    int n = x.size();
    vector<long long> boxes(n + 1, 0), moment(n + 1, 0);
    for (int i = 0; i < n; i++) {
        boxes[i + 1] = boxes[i] + w[i];
        moment[i + 1] = moment[i] + (long long)w[i] * x[i];
    }
    vector<int> before(n, -1), after(n, -1);
    for (int i = 0, last = -1; i < n; i++) {
        if (f[i]) last = i;
        before[i] = last;
    }
    for (int i = n - 1, last = -1; i >= 0; i--) {
        if (f[i]) last = i;
        after[i] = last;
    }
    auto cost = [&](int l, int r, int k) {
        int m = min(max(k, l - 1), r);
        long long left = x[k] * (boxes[m + 1] - boxes[l]) - (moment[m + 1] - moment[l]);
        long long right = moment[r + 1] - moment[m + 1] - x[k] * (boxes[r + 1] - boxes[m + 1]);
        return left + right;
    };
    int best = 0, start = 0, l = 0;
    for (int r = 0; r < n; r++) {
        while (l <= r) {
            long long half = (boxes[l] + boxes[r + 1] + 1) / 2;
            int mid = lower_bound(boxes.begin() + l + 1, boxes.begin() + r + 1, half) - boxes.begin() - 1;
            int leftRoom = before[mid], rightRoom = after[mid];
            if (leftRoom >= l && cost(l, r, leftRoom) <= B) break;
            if (rightRoom >= 0 && rightRoom <= r && cost(l, r, rightRoom) <= B) break;
            l++;  // viz: drop
        }
        if (r - l + 1 > best) {
            best = r - l + 1, start = l + 1;  // viz: best
        }
    }
    return {best, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long B;
    cin >> n >> B;
    vector<int> x(n), w(n), f(n);
    for (int& v : x) cin >> v;
    for (int& v : w) cin >> v;
    for (int& v : f) cin >> v;
    auto [len, start] = longestRun(B, x, w, f);
    cout << len << ' ' << start << '\n';
    return 0;
}
