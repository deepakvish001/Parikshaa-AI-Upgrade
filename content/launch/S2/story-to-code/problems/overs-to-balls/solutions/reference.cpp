#include <bits/stdc++.h>
using namespace std;

// One over is 6 balls, so the spell o.b is 6 * o + b balls.
long long totalBalls(const vector<long long>& overs, const vector<long long>& balls) {
    long long total = 0;
    for (int i = 0; i < (int)overs.size(); i++) {
        total += 6 * overs[i] + balls[i];  // viz: add
    }
    return total;
}

// Back to cricket notation: full overs, a dot, then the balls left over (0..5).
string asOvers(long long total) {
    long long full = total / 6;  // viz: full
    long long left = total % 6;  // viz: left
    return to_string(full) + "." + to_string(left);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<long long> overs(k), balls(k);
    for (int i = 0; i < k; i++) cin >> overs[i] >> balls[i];
    cout << asOvers(totalBalls(overs, balls)) << '\n';
    return 0;
}
