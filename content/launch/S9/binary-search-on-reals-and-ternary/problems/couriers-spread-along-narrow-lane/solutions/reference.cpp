#include <bits/stdc++.h>
using namespace std;

// Return the smallest time.
double spreadTime(const vector<int>& pos, const vector<int>& speed, int gap) {
    int slow = 1000;
    for (int v : speed) {
        slow = min(slow, v);  // viz: courier
    }
    double low = 0, high = ((double)pos.size() * gap + pos.back() - pos.front()) / slow + 1;
    for (int it = 0; it < 70; it++) {
        double mid = (low + high) / 2, last = -1e18;
        bool ok = true;
        for (size_t i = 0; i < pos.size() && ok; i++) {
            double move = speed[i] * mid;
            last = max(last + gap, pos[i] - move);
            if (last > pos[i] + move) ok = false;
        }
        if (ok) high = mid;
        else low = mid;
    }
    return low > 0 ? high : 0;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, gap;
    cin >> n >> gap;
    vector<int> pos(n), speed(n);
    for (int& p : pos) cin >> p;
    for (int& v : speed) cin >> v;
    printf("%.9f\n", spreadTime(pos, speed, gap));
    return 0;
}
