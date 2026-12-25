#include <bits/stdc++.h>
using namespace std;

typedef priority_queue<pair<long long, long long>, vector<pair<long long, long long>>, greater<pair<long long, long long>>> Heap;
Heap fall, rise;  // kinks {stored position, weight} of the falling arm (positions negated) and of the rising arm
long long dl = 0, dr = 0;  // real position = dl - stored on the left, dr + stored on the right

void addKink(Heap& heap, long long position, long long weight) {
    if (weight > 0) heap.push({position, weight});
}

void takeOne(Heap& heap) {
    auto [position, weight] = heap.top();
    heap.pop();
    addKink(heap, position, weight - 1);
}

// The wind pushes the two arms into each other. Return the new least value.
long long meet(long long w, long long least) {
    long long lv = least, rv = least, ls = 0, rs = 0;
    long long lp = dl - fall.top().first, rp = dr + rise.top().first;
    while (true) {
        bool hasL = !fall.empty(), hasR = !rise.empty();
        long long p = hasL ? dl - fall.top().first : 0;
        long long r = hasR ? dr + rise.top().first : 0;
        long long fp = lv + ls * (lp - p), fr = rv + rs * (r - rp);
        bool close = hasL && hasR && r - p < 2 * w;
        if (hasL && (fp <= rv + rs * (p + 2 * w - rp) || (close && fp <= fr))) {
            ls += fall.top().second;
            fall.pop();
            lv = fp;
            lp = p;
        } else if (hasR && (close || fr <= lv + ls * (lp - r + 2 * w))) {
            rs += rise.top().second;
            rise.pop();
            rv = fr;
            rp = r;
        } else {
            break;
        }
    }
    long long up = lv - rv + ls * (lp + w) + rs * (rp - w), down = ls + rs;
    long long c = up / down;
    if (up % down < 0) c--;
    long long low = lv + ls * (lp + w - c);
    long long high = rv + rs * (c + 1 + w - rp);
    long long mid = high - low;
    long long newL = dl + w, newR = dr - w;
    if (mid >= 0) {
        addKink(fall, newL - c, ls);
        addKink(rise, c - newR, mid);
        addKink(rise, c + 1 - newR, rs - mid);
        return low;
    }
    addKink(fall, newL - c, ls + mid);
    addKink(fall, newL - c - 1, -mid);
    addKink(rise, c + 1 - newR, rs);
    return high;
}

// Return the best sure total for every start.
vector<long long> boatCosts(int n, const vector<int>& m, const vector<int>& d, const vector<int>& a, const vector<int>& starts) {
    long long least = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long x = a[i], row = m[i], wind = d[i];
        long long p = fall.empty() ? x : dl - fall.top().first;
        long long r = rise.empty() ? x : dr + rise.top().first;
        if (p > x) {
            least += p - x;
            takeOne(fall);
            addKink(rise, p - dr, 1);
            addKink(fall, dl - x, 2);
        } else if (r < x) {
            least += x - r;
            takeOne(rise);
            addKink(fall, dl - r, 1);
            addKink(rise, x - dr, 2);
        } else {
            addKink(fall, dl - x, 1);
            addKink(rise, x - dr, 1);
        }
        long long gap = dr + rise.top().first - (dl - fall.top().first);
        dl += wind;
        dr -= wind;
        while (gap < 2 * wind) {
            auto [u, wu] = fall.top();
            auto [v, wv] = rise.top();
            long long left = dl - u, right = dr + v, part = min(wu, wv);
            if (left <= right) break;
            fall.pop();
            rise.pop();
            addKink(fall, u, wu - part);
            addKink(rise, v, wv - part);
            addKink(fall, dl - right, part);
            addKink(rise, left - dr, part);
            least += part * (left - right);
        }
        dl -= row;
        dr += row;
    }
    vector<long long> lpos, rpos, lw(1, 0), lt(1, 0), rw(1, 0), rt(1, 0);
    for (; !fall.empty(); fall.pop()) {
        long long p = dl - fall.top().first, weight = fall.top().second;
        lpos.push_back(-p);
        lw.push_back(lw.back() + weight);
        lt.push_back(lt.back() + weight * p);
    }
    for (; !rise.empty(); rise.pop()) {
        long long p = dr + rise.top().first, weight = rise.top().second;
        rpos.push_back(p);
        rw.push_back(rw.back() + weight);
        rt.push_back(rt.back() + weight * p);
    }
    vector<long long> answer;
    for (long long s : starts) {
        int i = lower_bound(lpos.begin(), lpos.end(), -s) - lpos.begin();
        int j = lower_bound(rpos.begin(), rpos.end(), s) - rpos.begin();
        answer.push_back(least + lt[i] - lw[i] * s + rw[j] * s - rt[j]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> m(n), d(n), a(n), starts(q);
    for (int i = 0; i < n; i++) cin >> m[i] >> d[i] >> a[i];
    for (int& s : starts) cin >> s;
    for (long long x : boatCosts(n, m, d, a, starts)) cout << x << '\n';
    return 0;
}
