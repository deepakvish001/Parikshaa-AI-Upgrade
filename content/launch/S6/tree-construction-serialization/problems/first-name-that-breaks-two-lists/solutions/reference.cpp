#include <bits/stdc++.h>
using namespace std;

// Return the 1-based index of the first clashing entry, or 0.
int firstClash(const vector<int>& first, const vector<int>& second) {
    int n = first.size();
    vector<int> where(n + 1, 0), stack;
    for (int i = 0; i < n; i++) where[second[i]] = i;
    vector<char> used(n + 1, 0);
    int wall = -1, open = 0;
    for (int k = 0; k < n; k++) {
        int p = where[first[k]];
        while (!stack.empty() && stack.back() < p) {
            wall = stack.back();
            stack.pop_back();
        }
        used[p] = 1;
        while (used[open]) open++;
        if (open < wall) return k + 1;
        stack.push_back(p);  // viz: open
    }
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> first(n), second(n);
    for (int& x : first) cin >> x;
    for (int& x : second) cin >> x;
    cout << firstClash(first, second) << '\n';
    return 0;
}
