#include <bits/stdc++.h>
using namespace std;

static int sizeT;
static vector<int> top_, seen_;
int countFrom(int node, int eye) {
    int total = 0;
    while (true) {
        if (top_[node] <= eye) return total;
        if (node >= sizeT) return total + 1;
        int left = 2 * node;
        if (top_[left] <= eye) node = left + 1;
        else { total += seen_[node] - seen_[left]; node = left; }
    }
}
void pull(int node) {
    int left = 2 * node;
    top_[node] = std::max(top_[left], top_[left + 1]);
    seen_[node] = seen_[left] + countFrom(left + 1, top_[left]);
}
// events are {1, i, v} or {2, l, e}, poles numbered from 1. Return the answers of type 2.
vector<int> countSeen(const vector<int>& heights, const vector<array<int, 3>>& events) {
    int n = heights.size();
    sizeT = 1;
    while (sizeT < n) sizeT *= 2;
    top_.assign(2 * sizeT, 0);
    seen_.assign(2 * sizeT, 0);
    for (int i = 0; i < n; i++) { top_[sizeT + i] = heights[i]; seen_[sizeT + i] = 1; }
    for (int node = sizeT - 1; node > 0; node--) pull(node);
    vector<int> answers;
    for (auto [kind, x, y] : events) {
        int node = sizeT + x - 1;
        if (kind == 1) {
            top_[node] = y;
            for (node /= 2; node > 0; node /= 2) pull(node);
            continue;
        }
        int eye = 0, total = 0;
        while (node > 0) {
            total += countFrom(node, eye);  // viz: block
            eye = std::max(eye, top_[node]);
            while (node & 1) node /= 2;
            if (node > 0) node++;
        }
        answers.push_back(total);
    }
    return answers;
}
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> heights(n);
    for (int& h : heights) cin >> h;
    vector<array<int, 3>> events(q);
    for (auto& ev : events) cin >> ev[0] >> ev[1] >> ev[2];
    for (int answer : countSeen(heights, events)) cout << answer << '\n';
    return 0;
}
