#include <bits/stdc++.h>
using namespace std;

int n = 4, k = 2;
vector<int> cur;
int found = 0;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// Choose the rest of cur from start..n. Items only grow, so each group appears once.
void choose(int start) {
    if ((int)cur.size() == k) {
        cout << show(cur) << "\n";
        found++;
        return;
    }
    for (int x = start; x <= n; x++) {
        cur.push_back(x);
        choose(x + 1);       // the next item must be bigger than x
        cur.pop_back();
    }
}

int main() {
    choose(1);
    cout << "C(" << n << ", " << k << ") = " << found << "\n";
    return 0;
}
