#include <bits/stdc++.h>
using namespace std;

int leaves = 0;

// Decide item i: pick it or leave it. cur is passed by &, so all frames share one list.
void subsets(const vector<int>& a, int i, vector<int>& cur, vector<vector<int>>& all) {
    if (i == (int)a.size()) {   // every item is decided: cur is one subset
        all.push_back(cur);     // push_back copies cur into all
        leaves++;
        return;
    }
    cur.push_back(a[i]);        // pick a[i]
    subsets(a, i + 1, cur, all);
    cur.pop_back();             // undo the pick (backtrack)
    subsets(a, i + 1, cur, all);  // not pick a[i]
}

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

int main() {
    vector<int> a = {1, 2, 3};
    vector<int> cur;
    vector<vector<int>> all;
    subsets(a, 0, cur, all);
    for (auto& s : all) cout << show(s) << "\n";
    cout << "leaves = " << leaves << "\n";
    return 0;
}
