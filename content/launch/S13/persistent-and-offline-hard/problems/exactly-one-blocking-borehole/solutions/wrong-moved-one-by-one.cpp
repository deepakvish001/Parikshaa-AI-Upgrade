#include <bits/stdc++.h>
using namespace std;

// d[i] is the depth of the i-th borehole from the west. Return the number of pairs.
long long countPairs(const vector<int>& d) {
    long long total = 0;
    // how many boreholes of the stack are shallower than depth
    auto below = [&](const vector<int>& stack, int depth) {
        return lower_bound(stack.begin(), stack.end(), depth, [&](int i, int x) { return d[i] < x; }) - stack.begin();
    };
    // line: the places lo..hi-1 from the shallowest to the deepest
    function<void(int, int, const vector<int>&)> solve = [&](int lo, int hi, const vector<int>& line) {
        if (hi - lo < 3) return;
        int mid = (lo + hi) / 2;
        vector<int> west, east;
        for (int i : line) (i < mid ? west : east).push_back(i);
        solve(lo, mid, west);
        solve(mid, hi, east);
        // free, once: the west boreholes with 0 and with 1 west blocker so far
        // near, after: the east ones that the next east borehole may see with 0 and with 1 borehole between
        vector<int> free, once, near, after;
        for (int i : line) {
            if (i < mid) {
                while (!once.empty() && once.back() < i) once.pop_back();
                int cut = free.size();
                while (cut && free[cut - 1] < i) cut--;
                once.insert(once.end(), free.rbegin(), free.rend() - cut);
                free.resize(cut);
                free.push_back(i);
            } else {
                while (!after.empty() && after.back() > i) after.pop_back();
                int cut = near.size();
                while (cut && near[cut - 1] > i) cut--;
                int first = cut ? d[near[cut - 1]] : 0;
                int second = cut > 1 ? d[near[cut - 2]] : 0;
                if (!after.empty()) second = max(second, d[after.back()]);
                long long oneEast = below(free, first) - below(free, second);
                long long oneWest = (long long)once.size() - below(once, first);
                total += oneEast + oneWest;  // viz: pair
                after.insert(after.end(), near.begin() + cut, near.end());
                near.resize(cut);
                near.push_back(i);
            }
        }
    };
    int n = d.size();
    vector<int> line(n);
    for (int i = 0; i < n; i++) line[i] = i;
    sort(line.begin(), line.end(), [&](int i, int j) { return d[i] < d[j]; });
    solve(0, n, line);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n);
    for (int& x : d) cin >> x;
    cout << countPairs(d) << '\n';
    return 0;
}
