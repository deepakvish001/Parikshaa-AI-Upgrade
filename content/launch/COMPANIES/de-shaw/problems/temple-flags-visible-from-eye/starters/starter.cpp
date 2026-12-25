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
    // TODO: your code here
    return {};
}
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
