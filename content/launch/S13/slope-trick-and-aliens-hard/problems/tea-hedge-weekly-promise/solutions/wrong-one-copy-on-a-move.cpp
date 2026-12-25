#include <bits/stdc++.h>
using namespace std;

typedef vector<pair<long long, int>> Log;  // {place, how many}; how many = 0 asks a question
typedef priority_queue<long long, vector<long long>, greater<long long>> Heap;

// Sums, over all questions, the distances from the asked place down to all points below it.
long long replay(const Log& log) {
    vector<long long> places;
    for (auto [p, m] : log)
        if (m != 0) places.push_back(p);
    sort(places.begin(), places.end());
    places.erase(unique(places.begin(), places.end()), places.end());
    int len = places.size();
    vector<long long> num(len + 1, 0), summed(len + 1, 0);
    long long answer = 0;
    for (auto [p, m] : log) {
        int i = lower_bound(places.begin(), places.end(), p) - places.begin();
        if (m != 0) {
            for (i++; i <= len; i += i & -i) {
                num[i] += m;
                summed[i] += p * m;
            }
        } else {
            for (; i > 0; i &= i - 1) answer += p * num[i] - summed[i];
        }
    }
    return answer;
}

// The cost of all bushes before bush i when bush i has height wanted[i], summed over i.
long long before(int n, int step, const vector<int>& a, const vector<int>& wanted) {
    Heap left, right;  // left: negated; true place in right = stored + off
    Log llog, rlog;
    long long off = 0, total = 0, lowest = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i], v = wanted[i];
        total += lowest;  // viz: bush
        off += step;
        long long lo = left.empty() ? x : -left.top(), hi = right.empty() ? x : right.top() + off;
        if (i > 0 && v < lo) llog.push_back({-v, 0});
        if (i > 0 && v > hi) rlog.push_back({v - off, 0});
        int l = 1, r = 1;  // how many copies of x go to each side
        if (x < lo) {
            lowest += lo - x;
            left.pop();
            right.push(lo - off);
            llog.push_back({-lo, -1});
            rlog.push_back({lo - off, 1});
            l = 1, r = 0;
        } else if (x > hi) {
            lowest += x - hi;
            right.pop();
            left.push(-hi);
            rlog.push_back({hi - off, -1});
            llog.push_back({-hi, 1});
            l = 0, r = 1;
        }
        for (int k = 0; k < l; k++) left.push(-x);
        for (int k = 0; k < r; k++) right.push(x - off);
        if (l > 0) llog.push_back({-x, l});
        if (r > 0) rlog.push_back({x - off, r});
    }
    return total + replay(llog) + replay(rlog);
}

// Return the total cost of all n weeks.
long long totalTrim(int n, int step, vector<int> height, vector<int> promise) {
    long long total = before(n, step, height, promise);
    for (int i = 0; i < n; i++) {
        total += abs(height[i] - promise[i]);
        height[i] = -height[i];
        promise[i] = -promise[i];
    }
    reverse(height.begin(), height.end());
    reverse(promise.begin(), promise.end());
    return total + before(n, step, height, promise);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, step;
    cin >> n >> step;
    vector<int> height(n), promise(n);
    for (int& x : height) cin >> x;
    for (int& x : promise) cin >> x;
    cout << totalTrim(n, step, height, promise) << '\n';
    return 0;
}
