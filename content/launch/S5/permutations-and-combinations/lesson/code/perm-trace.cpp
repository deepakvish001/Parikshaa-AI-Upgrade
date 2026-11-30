#include <bits/stdc++.h>
using namespace std;

vector<int> a = {1, 2, 3};
vector<bool> used(3, false);
vector<int> cur;
int leaves = 0, calls = 0;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// The used-array search, printing one line at every leaf.
void permute() {
    calls++;
    if (cur.size() == a.size()) {
        leaves++;
        cout << "leaf " << leaves << ": " << show(cur) << "\n";
        return;
    }
    for (int i = 0; i < (int)a.size(); i++) {
        if (used[i]) continue;
        used[i] = true;
        cur.push_back(a[i]);
        permute();
        cur.pop_back();
        used[i] = false;
    }
}

int main() {
    permute();
    cout << "calls = " << calls << ", cur at the end = " << show(cur) << "\n";
    return 0;
}
