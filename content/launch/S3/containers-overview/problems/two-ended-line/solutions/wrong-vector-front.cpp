#include <bits/stdc++.h>
using namespace std;

// Bug: keeps the line in a vector<long long>. pf is insert(begin(), x) and of is erase(begin());
// both shift every other item, O(n) each, so 2 * 10^5 operations at the front take O(q^2) time.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> line;
    string out;
    for (int i = 0; i < q; i++) {
        string op;
        cin >> op;
        if (op == "pf" || op == "pb") {
            long long x;
            cin >> x;
            if (op == "pf") line.insert(line.begin(), x);
            else line.push_back(x);
        } else if (line.empty()) {
            out += "EMPTY\n";
        } else if (op == "of") {
            out += to_string(line.front()) + '\n';
            line.erase(line.begin());
        } else {
            out += to_string(line.back()) + '\n';
            line.pop_back();
        }
    }
    cout << out;
    return 0;
}
