#include <bits/stdc++.h>
using namespace std;

// Couples the returning coach at the FAR END of the rake instead of in its old place.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> prv(n + 2), nxt(n + 2), pit;
    for (int i = 0; i <= n + 1; i++) {
        prv[i] = i - 1;
        nxt[i] = i + 1;
    }
    string out;
    for (int i = 0; i < q; i++) {
        char c;
        cin >> c;
        if (c == 'D') {
            int x;
            cin >> x;
            nxt[prv[x]] = nxt[x];
            prv[nxt[x]] = prv[x];
            pit.push_back(x);
        } else if (c == 'R') {
            if (pit.empty()) continue;
            int x = pit.back();
            pit.pop_back();
            int last = prv[n + 1];
            nxt[last] = x;
            prv[x] = last;
            nxt[x] = n + 1;
            prv[n + 1] = x;
        } else {
            int x;
            cin >> x;
            int b = nxt[x] == n + 1 ? 0 : nxt[x];
            out += to_string(prv[x]) + " " + to_string(b) + "\n";
        }
    }
    cout << out;
    return 0;
}
