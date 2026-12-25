#include <bits/stdc++.h>
using namespace std;

// h[i] is a height, year[i] is 'S' or 'J'. Team of k with at least m seniors.
int smallestGap(const vector<int>& h, const string& year, int k, int m) {
    int n = h.size();
    vector<pair<int, char>> order(n);
    for (int i = 0; i < n; i++) order[i] = {h[i], year[i]};
    sort(order.begin(), order.end());
    vector<int> seniors;
    for (int i = 0; i < n; i++)
        if (order[i].second == 'S') seniors.push_back(i);
    int best = -1, first = 0, s = seniors.size();
    for (int low = 0; low < n; low++) {
        int right = low + k - 1;
        if (m > 0) {
            while (first < s && seniors[first] < low) first++;
            if (first + m > s) break;
            right = max(right, seniors[first + m - 1]);  // viz: reach
        }
        if (right >= n) break;
        int gap = order[right].first - order[low].first;
        if (best < 0 || gap < best) best = gap;  // viz: better
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    string year;
    cin >> year;
    cout << smallestGap(h, year, k, m) << '\n';
    return 0;
}
