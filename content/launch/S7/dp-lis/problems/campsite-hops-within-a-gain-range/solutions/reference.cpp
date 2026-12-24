#include <bits/stdc++.h>
using namespace std;

// The largest number of halts.
int mostHalts(int n, int lo, int hi, const vector<int>& h) {
    vector<int> heights = h;
    sort(heights.begin(), heights.end());
    heights.erase(unique(heights.begin(), heights.end()), heights.end());
    int size = heights.size(), answer = 0;
    vector<int> tree(2 * size, 0);
    for (int x : h) {
        int left = lower_bound(heights.begin(), heights.end(), x - hi) - heights.begin() + size;
        int right = upper_bound(heights.begin(), heights.end(), x - lo) - heights.begin() + size;
        int before = 0;
        for (; left < right; left /= 2, right /= 2) {
            if (left & 1) before = max(before, tree[left++]);
            if (right & 1) before = max(before, tree[--right]);
        }
        int length = before + 1;  // viz: ask
        answer = max(answer, length);
        for (int at = lower_bound(heights.begin(), heights.end(), x) - heights.begin() + size; at; at /= 2)
            tree[at] = max(tree[at], length);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, lo, hi;
    cin >> n >> lo >> hi;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << mostHalts(n, lo, hi, h) << '\n';
    return 0;
}
