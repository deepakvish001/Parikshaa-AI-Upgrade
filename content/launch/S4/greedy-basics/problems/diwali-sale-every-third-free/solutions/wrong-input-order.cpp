#include <bits/stdc++.h>
using namespace std;

// Mistake: never sorts. It makes bills of 3 in the order the items were picked up and frees the
// cheapest of each, so a cheap item can be wasted in a bill next to other cheap items.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    long long pay = 0;
    for (int i = 0; i < n; i += 3) {
        if (i + 2 < n) {
            pay += p[i] + p[i + 1] + p[i + 2] - std::min({p[i], p[i + 1], p[i + 2]});
        } else {
            for (int j = i; j < n; j++) pay += p[j];
        }
    }
    cout << pay << "\n";
    return 0;
}
