#include <bits/stdc++.h>
using namespace std;

// Wrong: the best temperature starts at 0 instead of a[0]. When every day is below 0,
// no day beats 0, the index never moves, and it always prints day 1.
int hottestDay(const vector<int>& a) {
    int bestValue = 0;
    int best = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] > bestValue) {
            bestValue = a[i];
            best = i;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << hottestDay(a) + 1 << '\n';
    return 0;
}
