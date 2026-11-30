#include <bits/stdc++.h>
using namespace std;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// The next arrangement in dictionary order, by hand. Same result as std::next_permutation.
bool nextPerm(vector<int>& a, bool talk) {
    int n = a.size();
    int p = n - 2;
    while (p >= 0 && a[p] >= a[p + 1]) p--;      // 1. pivot: first drop, from the right
    if (p < 0) {                                  // the whole array falls: last arrangement
        reverse(a.begin(), a.end());              // wrap round to the first one
        return false;
    }
    int q = n - 1;
    while (a[q] <= a[p]) q--;                     // 2. from the right, first item bigger than the pivot
    if (talk) cout << "pivot a[" << p << "] = " << a[p] << ", swap with a[" << q << "] = " << a[q] << "\n";
    swap(a[p], a[q]);
    if (talk) cout << "after swap: " << show(a) << "\n";
    reverse(a.begin() + p + 1, a.end());          // 3. the tail was falling: make it rise
    if (talk) cout << "after reverse: " << show(a) << "\n";
    return true;
}

int main() {
    vector<int> a = {1, 3, 5, 4, 2};
    nextPerm(a, true);

    vector<int> b = {3, 2, 1};
    bool ok = nextPerm(b, false);
    cout << "[3, 2, 1] has a next: " << (ok ? "yes" : "no") << ", array is now " << show(b) << "\n";

    vector<int> c = {2, 1, 2};
    sort(c.begin(), c.end());                     // start from the smallest arrangement
    int count = 0;
    do {
        cout << show(c) << "\n";
        count++;
    } while (next_permutation(c.begin(), c.end()));   // the library does the same three steps
    cout << "arrangements of {2, 1, 2}: " << count << "\n";
    return 0;
}
