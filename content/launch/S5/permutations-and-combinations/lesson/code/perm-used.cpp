#include <bits/stdc++.h>
using namespace std;

vector<int> a = {1, 2, 3};
vector<bool> used(3, false);   // used[i] is true while a[i] sits in cur
vector<int> cur;
int leaves = 0, calls = 0;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// Fill the next place of cur with every item that is not used yet.
void permute() {
    calls++;
    if (cur.size() == a.size()) {   // every place is filled: one permutation
        cout << show(cur) << "\n";
        leaves++;
        return;
    }
    for (int i = 0; i < (int)a.size(); i++) {
        if (used[i]) continue;      // a[i] is already in cur
        used[i] = true;
        cur.push_back(a[i]);
        permute();
        cur.pop_back();             // undo both changes (backtrack)
        used[i] = false;
    }
}

int main() {
    permute();
    cout << "leaves = " << leaves << ", calls = " << calls << "\n";
    return 0;
}
