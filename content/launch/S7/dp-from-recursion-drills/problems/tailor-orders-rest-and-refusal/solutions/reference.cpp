#include <bits/stdc++.h>
using namespace std;

int bestBalance(const vector<int>& pay, const vector<int>& penalty, const vector<int>& rest) {
    int n = pay.size();
    vector<int> best(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int after = i + rest[i] + 1 < n ? i + rest[i] + 1 : n;
        int take = pay[i] + best[after];
        int skip = best[i + 1] - penalty[i];
        best[i] = take > skip ? take : skip;  // viz: day
    }
    return best[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> pay(n), penalty(n), rest(n);
    for (int i = 0; i < n; i++) cin >> pay[i] >> penalty[i] >> rest[i];
    cout << bestBalance(pay, penalty, rest) << '\n';
    return 0;
}
