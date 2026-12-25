#include <bits/stdc++.h>
using namespace std;

// t, p, q have n items; a[i] and b[i] are the window between lock i + 1 and lock i + 2. Return the least cost.
long long leastCost(const vector<int>& t, const vector<int>& p, const vector<int>& q, const vector<int>& a, const vector<int>& b) {
    typedef pair<long long, long long> Point;  // (key, weight)
    vector<Point> left, right;  // both are max-heaps: right keeps its keys negated
    long long shiftLeft = 0, shiftRight = 0, best = 0;
    auto push = [](vector<Point>& heap, long long key, long long weight) {
        heap.push_back({key, weight});
        push_heap(heap.begin(), heap.end());
    };
    auto pop = [](vector<Point>& heap) {
        pop_heap(heap.begin(), heap.end());
        heap.pop_back();
    };
    {
        long long at = t[0], cost = 0;
        for (size_t i = 1; i < t.size(); i++) {
            long long x = min(max((long long)t[i], at + a[i - 1]), at + b[i - 1]);
            cost += x < t[i] ? (long long)p[i] * (t[i] - x) : (long long)q[i] * (x - t[i]);
            at = x;
        }
        return cost;
    }
    for (size_t i = 0; i < t.size(); i++) {
        if (i) {
            shiftLeft += a[i - 1];
            shiftRight += b[i - 1];
        }
        long long x = t[i], need = q[i], moved = 0;
        while (need && !left.empty() && left[0].first + shiftLeft > x) {
            long long at = left[0].first + shiftLeft, take = min(need, left[0].second);
            if (take == left[0].second) pop(left);
            else left[0].second -= take;
            best += take * (at - x);
            push(right, -(at - shiftRight), take);
            need -= take;
            moved += take;
        }
        if (moved) push(left, x - shiftLeft, moved);
        if (need) push(right, -(x - shiftRight), need);
        need = p[i];
        moved = 0;
        while (need && !right.empty() && -right[0].first + shiftRight < x) {
            long long at = -right[0].first + shiftRight, take = min(need, right[0].second);
            if (take == right[0].second) pop(right);
            else right[0].second -= take;
            best += take * (x - at);
            push(left, at - shiftLeft, take);
            need -= take;
            moved += take;
        }
        if (moved) push(right, -(x - shiftRight), moved);
        if (need) push(left, x - shiftLeft, need);  // viz: lock
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), p(n), q(n), a(n - 1), b(n - 1);
    for (int i = 0; i < n; i++) cin >> t[i] >> p[i] >> q[i];
    for (int i = 0; i + 1 < n; i++) cin >> a[i] >> b[i];
    cout << leastCost(t, p, q, a, b) << '\n';
    return 0;
}
