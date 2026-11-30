#include <bits/stdc++.h>
using namespace std;

vector<int> a = {1, 2, 3};
vector<vector<int>> all;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// Places 0..i-1 are fixed. Bring each of a[i..n-1] to place i, then fix the rest.
void permute(int i) {
    if (i == (int)a.size()) {
        all.push_back(a);
        cout << show(a) << "\n";
        return;
    }
    for (int j = i; j < (int)a.size(); j++) {
        swap(a[i], a[j]);   // a[j] moves to place i
        permute(i + 1);
        swap(a[i], a[j]);   // swap back: a is as it was before (backtrack)
    }
}

int main() {
    permute(0);
    bool sorted = is_sorted(all.begin(), all.end());
    cout << "in dictionary order: " << (sorted ? "yes" : "no") << "\n";
    cout << "a at the end: " << show(a) << "\n";
    return 0;
}
