#include <bits/stdc++.h>
using namespace std;

// Bug (speed): keeps only id -> price and answers each question by walking every item. With
// 2.5 * 10^4 items and 2.5 * 10^4 questions that is about 6 * 10^8 steps through the map.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    map<int, int> cur;
    string out, op;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "set") {
            int i, p;
            cin >> i >> p;
            cur[i] = p;
        } else if (cur.empty()) {
            out += "NONE\n";
        } else {
            bool cheap = op == "cheapest";
            int best = -1, bp = 0;
            for (auto& [id, p] : cur)
                if (best == -1 || (cheap ? p < bp : p > bp)) best = id, bp = p;
            out += to_string(best) + '\n';
        }
    }
    cout << out;
    return 0;
}
