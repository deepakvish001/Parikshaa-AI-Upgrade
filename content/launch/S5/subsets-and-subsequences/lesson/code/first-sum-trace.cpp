#include <bits/stdc++.h>
using namespace std;

vector<int> a = {1, 2, 1};
int k = 2;
vector<int> cur;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// Find one subsequence with sum k, printing every add, remove and leaf.
bool findFirst(int i, int sum) {
    if (i == (int)a.size()) {
        cout << "leaf " << show(cur) << " sum " << sum << ": " << (sum == k ? "yes" : "no") << "\n";
        return sum == k;
    }
    cur.push_back(a[i]);
    cout << "pick " << a[i] << " -> " << show(cur) << "\n";
    if (findFirst(i + 1, sum + a[i])) return true;   // found: stop at once
    cur.pop_back();
    cout << "pop -> " << show(cur) << "\n";
    return findFirst(i + 1, sum);                     // not pick a[i]
}

int main() {
    if (findFirst(0, 0)) cout << "found " << show(cur) << "\n";
    return 0;
}
