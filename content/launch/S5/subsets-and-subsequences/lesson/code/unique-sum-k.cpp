#include <bits/stdc++.h>
using namespace std;

vector<int> a = {3, 1, 4, 1, 2, 3};
int k = 6;
vector<int> cur;
int nodes = 0;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// Pick the next item from start onwards; left is how much sum we still need.
void solve(int start, int left) {
    nodes++;
    if (left == 0) { cout << show(cur) << "\n"; return; }
    for (int i = start; i < (int)a.size(); i++) {
        if (i > start && a[i] == a[i - 1]) continue;   // duplicate at this level
        if (a[i] > left) break;                        // sorted: all later items are bigger
        cur.push_back(a[i]);
        solve(i + 1, left - a[i]);
        cur.pop_back();
    }
}

// Count index-sets with sum k, to see how many repeats we avoided.
int countAll(int i, int sum) {
    if (i == (int)a.size()) return sum == k ? 1 : 0;
    return countAll(i + 1, sum + a[i]) + countAll(i + 1, sum);
}

int main() {
    sort(a.begin(), a.end());                          // 1 1 2 3 3 4
    cout << "index sets with sum " << k << ": " << countAll(0, 0) << "\n";
    cout << "unique:\n";
    solve(0, k);
    cout << "nodes visited = " << nodes << "\n";
    return 0;
}
