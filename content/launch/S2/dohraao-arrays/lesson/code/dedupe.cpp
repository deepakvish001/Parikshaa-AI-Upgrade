#include <bits/stdc++.h>
using namespace std;

// Read until the end of input; keep only the first copy of each value (values 0..1000), in order.
int main() {
    vector<int> out;
    vector<bool> seen(1001, false);
    int x;
    while (cin >> x) {
        if (!seen[x]) {
            seen[x] = true;
            out.push_back(x);
        }
    }
    cout << out.size() << ':';
    for (int v : out) cout << ' ' << v;
    cout << '\n';
    return 0;
}
