#include <bits/stdc++.h>
using namespace std;

// C++ traps: pass the working vector by reference (&), not by value, and
// undo every change to shared state on the way back.
vector<vector<int>> result;

void subsets(const vector<int>& a, int i, vector<int>& cur) {   // & : no copy per call
    if (i == (int)a.size()) { result.push_back(cur); return; }   // push_back stores a copy
    cur.push_back(a[i]);
    subsets(a, i + 1, cur);
    cur.pop_back();                                               // undo, or later subsets break
    subsets(a, i + 1, cur);
}

long long sumTo(int n) {               // depth n: 10^5 small frames fit in 8 MB
    if (n == 0) return 0;
    return n + sumTo(n - 1);
}

int main() {
    vector<int> a = {1, 2, 3}, cur;
    subsets(a, 0, cur);
    cout << result.size() << " subsets:";
    for (auto& s : result) {
        cout << " {";
        for (int k = 0; k < (int)s.size(); k++) cout << (k ? "," : "") << s[k];
        cout << "}";
    }
    cout << "\n";
    cout << "cur is empty again: " << (cur.empty() ? "yes" : "no") << "\n";
    cout << "sumTo(100000) = " << sumTo(100000) << "\n";
    return 0;
}
