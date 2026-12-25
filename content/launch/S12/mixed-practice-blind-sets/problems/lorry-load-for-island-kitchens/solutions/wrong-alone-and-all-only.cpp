#include <bits/stdc++.h>
using namespace std;

// Kitchen j can use crate i if bit j of c[i] is 1. Return the shortest length, or -1.
int shortestLoad(const vector<int>& need, const vector<int>& c) {
    int size = 1 << need.size();
    vector<long long> want(size, 0), have(size, 0);
    for (int group = 1; group < size; group++)
        for (size_t j = 0; j < need.size(); j++)
            if (group >> j & 1) want[group] += need[j];
    int lacking = size - 1, best = -1, left = 0;
    for (int group = 1; group < size; group++)
        if (__builtin_popcount(group) > 1 && group != size - 1) {
            lacking--;
            want[group] = -(long long)1e9;
        }
    for (int right = 0; right < (int)c.size(); right++) {
        for (int group = 1; group < size; group++)
            if (group & c[right]) {
                if (++have[group] == want[group]) lacking--;
            }
        while (lacking == 0) {
            int length = right - left + 1;  // viz: fits
            if (best < 0 || length < best) best = length;
            for (int group = 1; group < size; group++)
                if (group & c[left]) {
                    if (have[group] == want[group]) lacking++;
                    have[group]--;
                }
            left++;  // viz: drop
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> need(m), c(n);
    for (int& v : need) cin >> v;
    for (int& v : c) cin >> v;
    cout << shortestLoad(need, c) << '\n';
    return 0;
}
