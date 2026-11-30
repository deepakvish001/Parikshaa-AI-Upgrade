#include <bits/stdc++.h>
using namespace std;

vector<int> a = {2, 1, 2, 1};
vector<bool> used;
vector<int> cur;
int leaves = 0;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

void permute(bool skip) {
    if (cur.size() == a.size()) {
        if (skip) cout << show(cur) << "\n";
        leaves++;
        return;
    }
    for (int i = 0; i < (int)a.size(); i++) {
        if (used[i]) continue;
        // Equal copies go in left to right: a[i] may be used only after a[i - 1] is.
        if (skip && i > 0 && a[i] == a[i - 1] && !used[i - 1]) continue;
        used[i] = true;
        cur.push_back(a[i]);
        permute(skip);
        cur.pop_back();
        used[i] = false;
    }
}

int main() {
    sort(a.begin(), a.end());        // {1, 1, 2, 2}: equal values side by side
    used.assign(a.size(), false);
    permute(false);
    cout << "without the rule: " << leaves << " leaves\n";
    leaves = 0;
    permute(true);
    cout << "with the rule: " << leaves << " leaves\n";
    return 0;
}
