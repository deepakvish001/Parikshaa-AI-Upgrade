#include <bits/stdc++.h>
using namespace std;

vector<int> a = {6, 2, 9, 4, 1, 7};

string show(int lo, int hi) {
    string s = "[";
    for (int i = lo; i <= hi; i++) s += (i > lo ? " " : "") + to_string(a[i]);
    return s + "]";
}

// Divide only: print how merge sort would split a[lo..hi].
void split(int lo, int hi, int depth) {
    cout << string(2 * depth, ' ') << show(lo, hi) << "\n";
    if (lo == hi) return;                     // one item: nothing to split
    int mid = lo + (hi - lo) / 2;
    split(lo, mid, depth + 1);                // left half
    split(mid + 1, hi, depth + 1);            // right half
}

int main() {
    split(0, (int)a.size() - 1, 0);
    return 0;
}
