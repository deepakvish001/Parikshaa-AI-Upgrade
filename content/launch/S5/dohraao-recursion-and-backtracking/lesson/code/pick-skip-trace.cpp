#include <bits/stdc++.h>
using namespace std;

// Dry run: pick/skip + pruning. Find every group of the sorted values
// that adds up to exactly T. Print a line at each prune and each find.
vector<int> a = {2, 3, 4, 6};
int T = 6;
vector<int> chosen;
int answers = 0, calls = 0;

string show(const vector<int>& v) {
    string s = "[";
    for (int k = 0; k < (int)v.size(); k++) s += (k ? " " : "") + to_string(v[k]);
    return s + "]";
}

void go(int i, int sum) {
    calls++;
    if (sum == T) { answers++; cout << "found " << show(chosen) << "\n"; return; }
    if (i == (int)a.size()) return;
    if (sum + a[i] > T) {               // sorted: every later value is bigger too
        cout << "prune at " << a[i] << ", chosen " << show(chosen) << "\n";
        return;
    }
    chosen.push_back(a[i]);             // pick
    go(i + 1, sum + a[i]);
    chosen.pop_back();                  // undo the pick
    go(i + 1, sum);                     // skip
}

int main() {
    go(0, 0);
    cout << "answers " << answers << ", calls " << calls << "\n";
    return 0;
}
