#include <bits/stdc++.h>
using namespace std;

// Return the total number of balls in all spells. Spell i is overs[i] overs and balls[i] balls.
long long totalBalls(const vector<long long>& overs, const vector<long long>& balls) {
    // TODO: your code here
    return 0;
}

// Return total balls in cricket notation, for example 62 balls -> "10.2".
string asOvers(long long total) {
    // TODO: your code here
    return "0.0";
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
