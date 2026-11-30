#include <bits/stdc++.h>
using namespace std;

// Bug: a vector (of long long, by habit) with insert at begin() for pf and erase(begin()) for of.
// Each of those shifts every item: for 2 * 10^5 pf operations that is about 2 * 10^10 moves.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> v;
    string out;
    for (int k = 0; k < q; k++) {
        string op;
        cin >> op;
        if (op == "pf") {
            long long x;
            cin >> x;
            v.insert(v.begin(), x);
        } else if (op == "pb") {
            long long x;
            cin >> x;
            v.push_back(x);
        } else if (op == "get") {
            int i;
            cin >> i;
            out += to_string(v[i - 1]) + '\n';
        } else if (op == "of") {
            v.erase(v.begin());
        } else {
            v.pop_back();
        }
    }
    cout << out;
    return 0;
}
