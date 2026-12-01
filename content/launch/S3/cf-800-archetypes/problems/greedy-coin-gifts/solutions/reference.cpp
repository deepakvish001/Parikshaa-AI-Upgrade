#include <bits/stdc++.h>
using namespace std;

// Sort the gifts by price and take the cheapest while the total stays within B.
// The total can pass 2^31, so it is long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        long long B;
        cin >> n >> B;
        vector<long long> p(n);
        for (auto &x : p) cin >> x;
        vector<int> order(n);
        iota(order.begin(), order.end(), 0);
        sort(order.begin(), order.end(), [&](int x, int y) {
            return p[x] != p[y] ? p[x] < p[y] : x < y;
        });
        long long total = 0;
        int k = 0;
        for (int i : order) {
            if (total + p[i] > B) {
                break;                                                         // viz: stop
            }
            total += p[i];
            k++;                                                               // viz: take
        }
        vector<int> chosen(order.begin(), order.begin() + k);
        sort(chosen.begin(), chosen.end());
        out += to_string(k);
        for (int x : chosen) out += " " + to_string(x + 1);
        out += "\n";                                                           // viz: answer
    }
    cout << out;
    return 0;
}
