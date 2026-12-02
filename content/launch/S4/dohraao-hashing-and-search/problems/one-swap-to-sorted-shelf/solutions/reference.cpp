#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    // The fixed shelf can only be the sorted copy: a non-decreasing order of the same prices is unique.
    vector<int> s = p;  // a real copy, so sorting s leaves p as it is
    sort(s.begin(), s.end());  // viz: sorted
    vector<int> wrong;  // the 1-based places where the shelf and the copy differ
    for (int i = 0; i < n; i++) {
        if (p[i] != s[i]) wrong.push_back(i + 1);  // viz: look
    }
    // 1 swap changes exactly 2 places, so it can fix the shelf only if exactly 2 places are wrong.
    if (wrong.empty()) {
        cout << "0 0\n";
    } else if (wrong.size() == 2) {
        cout << wrong[0] << " " << wrong[1] << "\n";  // viz: pair
    } else {
        cout << "-1\n";
    }
    return 0;
}
