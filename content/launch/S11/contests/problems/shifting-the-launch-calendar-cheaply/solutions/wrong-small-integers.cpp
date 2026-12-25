#include <bits/stdc++.h>
using namespace std;

// Five vectors of length n (l[0] and r[0] are not used). Return the smallest cost.
long long cheapestCalendar(const vector<int>& a, const vector<int>& p, const vector<int>& q,
                           const vector<int>& l, const vector<int>& r) {
    typedef pair<long long, int> Point;  // position without the shift, weight
    priority_queue<Point> left;
    priority_queue<Point, vector<Point>, greater<Point>> right;
    long long shiftLeft = 0, shiftRight = 0;
    int best = 0;
    for (size_t i = 0; i < a.size(); i++) {
        if (i) {
            shiftLeft += l[i];
            shiftRight += r[i];
        }
        long long day = a[i];
        // cost of being earlier
        int rest = q[i];
        if (rest) right.push({day - shiftRight, rest});
        while (rest) {
            Point top = right.top();
            right.pop();
            long long at = top.first + shiftRight;
            int take = min(rest, top.second);
            best += (long long)take * (day - at);  // viz: early
            left.push({at - shiftLeft, take});
            if (top.second > take) right.push({top.first, top.second - take});
            rest -= take;
        }
        // cost of being later
        rest = p[i];
        if (rest) left.push({day - shiftLeft, rest});
        while (rest) {
            Point top = left.top();
            left.pop();
            long long at = top.first + shiftLeft;
            int take = min(rest, top.second);
            best += (long long)take * (at - day);  // viz: late
            right.push({at - shiftRight, take});
            if (top.second > take) left.push({top.first, top.second - take});
            rest -= take;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), p(n), q(n), l(n), r(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> p[i] >> q[i] >> l[i] >> r[i];
    cout << cheapestCalendar(a, p, q, l, r) << '\n';
    return 0;
}
