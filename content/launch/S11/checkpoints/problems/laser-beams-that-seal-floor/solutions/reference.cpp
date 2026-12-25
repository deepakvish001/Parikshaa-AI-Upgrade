#include <bits/stdc++.h>
using namespace std;

struct Hall {
    vector<int> count, group, root;
    int merged = 0, meetings = 0;
    Hall(int size, int n) : count(4 * size + 4, 0), group(4 * size + 4, -1), root(n) {
        for (int i = 0; i < n; i++) root[i] = i;
    }
    int lead(int a) {
        while (root[a] != a) a = root[a] = root[root[a]];
        return a;
    }
    void push(int node) {
        if (group[node] < 0) return;
        for (int child = 2 * node; child <= 2 * node + 1; child++)
            if (count[child]) group[child] = group[node];
    }
    void pull(int node) {
        int a = 2 * node, b = a + 1;
        count[node] = count[a] + count[b];
        if (!count[a]) group[node] = group[b];
        else if (!count[b]) group[node] = group[a];
        else if (group[a] >= 0 && group[b] >= 0 && lead(group[a]) == lead(group[b])) group[node] = group[a];
        else group[node] = -1;
    }
    void change(int node, int lo, int hi, int at, int beam) {
        if (lo == hi) {
            count[node] = beam < 0 ? 0 : 1;
            group[node] = beam;
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        if (at <= mid) change(2 * node, lo, mid, at, beam);
        else change(2 * node + 1, mid + 1, hi, at, beam);
        pull(node);
    }
    void take(int node, int lo, int hi, int left, int right, int beam) {
        if (right < lo || hi < left || !count[node]) return;
        if (left <= lo && hi <= right && group[node] >= 0) {
            meetings += count[node];
            int a = lead(group[node]), b = lead(beam);
            if (a != b) {
                root[a] = b;
                merged++;
            }
            return;
        }
        push(node);
        int mid = (lo + hi) / 2;
        take(2 * node, lo, mid, left, right, beam);
        take(2 * node + 1, mid + 1, hi, left, right, beam);
        pull(node);
    }
};
int sealedPatches(int n, const vector<int>& x1, const vector<int>& y1, const vector<int>& x2, const vector<int>& y2) {
    vector<int> heights;
    for (int i = 0; i < n; i++)
        if (y1[i] == y2[i]) heights.push_back(y1[i]);
    sort(heights.begin(), heights.end());
    heights.erase(unique(heights.begin(), heights.end()), heights.end());
    int size = heights.size();
    Hall hall(size, n);
    vector<array<int, 3>> events;
    for (int i = 0; i < n; i++) {
        if (y1[i] == y2[i]) {
            events.push_back({x1[i], 0, i});
            events.push_back({x2[i], 2, i});
        } else events.push_back({x1[i], 1, i});
    }
    sort(events.begin(), events.end());
    for (auto& event : events) {
        int kind = event[1], i = event[2];
        if (kind == 1) {
            int left = lower_bound(heights.begin(), heights.end(), y1[i]) - heights.begin();
            int right = int(upper_bound(heights.begin(), heights.end(), y2[i]) - heights.begin()) - 1;
            if (left <= right) hall.take(1, 0, size - 1, left, right, i);  // viz: beam
        } else {
            int at = lower_bound(heights.begin(), heights.end(), y1[i]) - heights.begin();
            hall.change(1, 0, size - 1, at, kind == 0 ? i : -1);  // viz: flat
        }
    }
    return hall.meetings - hall.merged;
}

int main() {
    int n;
    cin >> n;
    vector<int> x1(n), y1(n), x2(n), y2(n);
    for (int i = 0; i < n; i++) cin >> x1[i] >> y1[i] >> x2[i] >> y2[i];
    cout << sealedPatches(n, x1, y1, x2, y2) << endl;
    return 0;
}
