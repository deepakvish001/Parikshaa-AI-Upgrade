#include <bits/stdc++.h>
using namespace std;

// The largest total of one pallet.
long long mostBricks(int n, const vector<int>& s) {
    int top = *max_element(s.begin(), s.end());
    vector<long long> count_of(top + 1, 0), best(top + 1, 0);
    for (int x : s) count_of[x]++;
    long long answer = 0;
    for (int v = 1; v <= top; v++) {
        if (!count_of[v]) continue;
        best[v] += v * count_of[v];  // viz: take
        answer = max(answer, best[v]);
        for (int m = 2 * v; m <= top; m += v) best[m] = max(best[m], best[v]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    cout << mostBricks(n, s) << '\n';
    return 0;
}
