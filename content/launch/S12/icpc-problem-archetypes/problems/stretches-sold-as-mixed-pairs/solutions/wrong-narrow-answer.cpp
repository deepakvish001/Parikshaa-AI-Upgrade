#include <bits/stdc++.h>
using namespace std;

// c has the n colours in order. Return the number of sellable stretches.
long long countSellable(int n, const vector<int>& c) {
    vector<vector<int>> places(n + 1);
    for (int i = 1; i <= n; i++) places[c[i - 1]].push_back(i);
    long long bad = 0;
    vector<int> seen(2 * n + 6, 0);
    for (int colour = 1; colour <= n; colour++) {
        vector<array<int, 3>> blocks;
        for (int p : places[colour]) {
            int first = p, last = p, size = 1;  // viz: take
            while (!blocks.empty() && blocks.back()[1] + blocks.back()[2] + 1 >= first - size) {
                first = blocks.back()[0];
                size += blocks.back()[2];
                blocks.pop_back();
            }
            blocks.push_back({first, last, size});
        }
        for (auto& block : blocks) {
            int low = std::max(1, block[0] - block[2]), high = std::min(n, block[1] + block[2]);
            int at = high - low + 2;
            vector<int> touched{at};
            long long less = 0, other = 0;  // viz: block
            seen[at] = 1;
            for (int i = low; i <= high; i++) {
                if (c[i - 1] == colour) {
                    long long up = less + seen[at];
                    less = other;
                    other = up;
                    at++;
                } else {
                    long long down = other - seen[at - 1];
                    other = less;
                    less = down;
                    at--;
                }
                bad += less;
                seen[at]++;
                touched.push_back(at);
            }
            for (int t : touched) seen[t] = 0;
        }
    }
    int all = (int)((unsigned)(n / 2) * (unsigned)((n + 1) / 2));
    return all - bad;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << countSellable(n, c) << '\n';
    return 0;
}
