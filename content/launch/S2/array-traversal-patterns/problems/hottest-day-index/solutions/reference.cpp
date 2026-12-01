#include <bits/stdc++.h>
using namespace std;

// The box of the highest temperature. Box 0 is a real candidate, and strict >
// keeps the first day when two days tie.
int hottestDay(const vector<int>& a) {
    int best = 0;
    for (int i = 1; i < (int)a.size(); i++) {
        if (a[i] > a[best]) {  // viz: check
            best = i;  // viz: move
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
