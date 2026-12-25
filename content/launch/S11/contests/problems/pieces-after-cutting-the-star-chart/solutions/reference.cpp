#include <bits/stdc++.h>
using namespace std;

static int parent_[100005], active_[1 << 18], group_[1 << 18];
static long long crossings_;
static int findRoot(int a) {
while (parent_[a] != a) a = parent_[a] = parent_[parent_[a]];
return a;
}
static void pull(int node) {
int a = 2 * node, b = a + 1;
active_[node] = active_[a] + active_[b];
if (!active_[a]) group_[node] = group_[b];
else if (!active_[b]) group_[node] = group_[a];
else if (group_[a] >= 0 && group_[b] >= 0 && findRoot(group_[a]) == findRoot(group_[b])) group_[node] = group_[a];
else group_[node] = -1;
}
static void crossCut(int node, int low, int high, int left, int right, int cut) {
if (right <= low || high <= left || !active_[node]) return;
if (left <= low && high <= right && group_[node] >= 0) {
crossings_ += active_[node];
int a = findRoot(cut), b = findRoot(group_[node]);
if (a != b) parent_[a] = b;
return;
}
int mid = (low + high) / 2;
crossCut(2 * node, low, mid, left, right, cut);
crossCut(2 * node + 1, mid, high, left, right, cut);
pull(node);
}

// Return the number of pieces of paper.
long long countPieces(int n, const vector<int>& x1, const vector<int>& y1, const vector<int>& x2, const vector<int>& y2) {
    vector<int> heights;
    for (int i = 0; i < n; i++)
        if (y1[i] == y2[i]) heights.push_back(y1[i]);
    sort(heights.begin(), heights.end());
    int size = 1;
    while (size < (int)heights.size()) size *= 2;
    for (int i = 0; i < 2 * size; i++) active_[i] = 0, group_[i] = -1;
    iota(parent_, parent_ + n, 0);
    crossings_ = 0;
    vector<array<int, 3>> events;
    for (int i = 0; i < n; i++) {
        if (y1[i] == y2[i]) {
            events.push_back({x1[i], 0, i});
            events.push_back({x2[i], 1, i});
        } else {
            events.push_back({x1[i], 2, i});
        }
    }
    sort(events.begin(), events.end());
    auto rankOf = [&](int y) { return int(lower_bound(heights.begin(), heights.end(), y) - heights.begin()); };
    for (auto& e : events) {
        int kind = e[1], i = e[2];
        if (kind == 2) {
            crossCut(1, 0, size, rankOf(y1[i]), rankOf(y2[i]), i);  // viz: sweep
        } else {
            int node = size + rankOf(y1[i]);
            active_[node] = kind == 0;
            group_[node] = kind == 0 ? i : -1;
            for (node /= 2; node; node /= 2) pull(node);  // viz: sweep
        }
    }
    int groups = 0;
    for (int i = 0; i < n; i++) groups += findRoot(i) == i;
    return crossings_ - n + groups + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x1(n), y1(n), x2(n), y2(n);
    for (int i = 0; i < n; i++) cin >> x1[i] >> y1[i] >> x2[i] >> y2[i];
    cout << countPieces(n, x1, y1, x2, y2) << '\n';
    return 0;
}
