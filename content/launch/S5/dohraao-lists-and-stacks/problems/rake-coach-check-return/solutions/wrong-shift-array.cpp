#include <bits/stdc++.h>
using namespace std;

// Correct but slow: keeps the rake as a plain array. Detach finds the coach and erases it
// (shifting everything behind it), put back inserts at the remembered place (shifting again),
// and a question searches the array. Each command is O(n): about 6 * 10^9 steps on the anti tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> rake(n);
    for (int i = 0; i < n; i++) rake[i] = i + 1;
    vector<pair<int, int>> pit;
    string out;
    for (int i = 0; i < q; i++) {
        char c;
        cin >> c;
        if (c == 'D') {
            int x;
            cin >> x;
            int at = (int)(find(rake.begin(), rake.end(), x) - rake.begin());
            rake.erase(rake.begin() + at);
            pit.push_back({x, at});
        } else if (c == 'R') {
            if (pit.empty()) continue;
            auto [x, at] = pit.back();
            pit.pop_back();
            rake.insert(rake.begin() + at, x);
        } else {
            int x;
            cin >> x;
            int at = (int)(find(rake.begin(), rake.end(), x) - rake.begin());
            int a = at > 0 ? rake[at - 1] : 0;
            int b = at + 1 < (int)rake.size() ? rake[at + 1] : 0;
            out += to_string(a) + " " + to_string(b) + "\n";
        }
    }
    cout << out;
    return 0;
}
