#include <bits/stdc++.h>
using namespace std;

struct Event { int kind, x, y, d; };

vector<int> filesNearby(const vector<Event>& events) {
    vector<int> vals;
    for (const Event& e : events)
        if (e.kind == 1) vals.push_back(e.x - e.y);
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int top = vals.size();
    struct Step { int key, lo, hi, who, sign; };
    vector<Step> st;
    int asked = 0;
    auto upTo = [&](int v) { return (int)(upper_bound(vals.begin(), vals.end(), v) - vals.begin()); };
    for (const Event& e : events) {
        int u = e.x + e.y, v = e.x - e.y;
        if (e.kind == 1) {
            st.push_back({2 * u, upTo(v), 0, -1, 0});
        } else {
            int lo = upTo(v - e.d - 1), hi = upTo(v + e.d);
            st.push_back({2 * (u - e.d - 1) + 1, lo, hi, asked, -1});
            st.push_back({2 * (u + e.d) + 1, lo, hi, asked, 1});
            asked++;
        }
    }
    int m = st.size();
    vector<int> res(asked, 0), tree(top + 1, 0), order(m), merged(m), used;
    for (int i = 0; i < m; i++) order[i] = i;
    for (int width = 1; width < m; width *= 2) {
        for (int start = 0; start + width < m; start += 2 * width) {
            int mid = start + width, end = min(start + 2 * width, m);
            int i = start, out = start;
            used.clear();
            for (int q = mid; q < end; q++) {
                int j = order[q];
                while (i < mid && st[order[i]].key < st[j].key) {
                    int t = order[i++];
                    merged[out++] = t;
                    if (st[t].key & 1) continue;
                    used.push_back(st[t].lo);
                    for (int k = st[t].lo; k <= top; k += k & -k) tree[k]++;
                }
                merged[out++] = j;
                if (!(st[j].key & 1)) continue;
                int s = 0;
                for (int k = st[j].hi; k > 0; k &= k - 1) s += tree[k];
                for (int k = st[j].lo; k > 0; k &= k - 1) s -= tree[k];
                res[st[j].who] += st[j].sign * s;  // viz: ask
            }
            for (int c : used)
                for (int k = c; k <= top && tree[k]; k += k & -k) tree[k] = 0;
            while (i < mid) merged[out++] = order[i++];
            copy(merged.begin() + start, merged.begin() + end, order.begin() + start);
        }
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<Event> events(q);
    for (auto& e : events) {
        cin >> e.kind >> e.x >> e.y;
        e.d = 0;
        if (e.kind == 2) cin >> e.d;
    }
    for (int v : filesNearby(events)) cout << v << '\n';
    return 0;
}
