#include <bits/stdc++.h>
using namespace std;

// Erase-remove: remove_if moves every kept number forward, in order, in one pass, and returns
// the new logical end; erase then cuts off the tail. O(n) in total, with no shifting per deletion.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto newEnd = remove_if(a.begin(), a.end(), [](int x) { return x < 0; });   // viz: keep
    int removed = (int)(a.end() - newEnd);                                     // viz: drop
    a.erase(newEnd, a.end());
    string out;
    if (a.empty()) out = "NONE";
    for (size_t i = 0; i < a.size(); i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n' + to_string(removed) + '\n';                                   // viz: answer
    cout << out;
    return 0;
}
