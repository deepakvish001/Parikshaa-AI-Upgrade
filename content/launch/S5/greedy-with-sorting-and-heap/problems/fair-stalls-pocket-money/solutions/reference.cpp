#include <bits/stdc++.h>
using namespace std;

// Walk past the stalls in order and stop at every one. If the money drops below 0,
// undo the worst stop taken so far: the most negative amount (a min-heap keeps it on top).
int mostStops(long long money, const vector<long long>& gains) {
    priority_queue<long long, vector<long long>, greater<long long>> taken;
    int stops = 0;
    for (long long g : gains) {
        money += g;
        stops += 1;  // viz: take
        if (g < 0) taken.push(g);
        if (money < 0) {
            long long worst = taken.top();
            taken.pop();
            money -= worst;
            stops -= 1;  // viz: undo
        }
    }
    return stops;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long m;
        cin >> n >> m;
        vector<long long> gains(n);
        for (auto& x : gains) cin >> x;
        cout << mostStops(m, gains) << '\n';
    }
    return 0;
}
