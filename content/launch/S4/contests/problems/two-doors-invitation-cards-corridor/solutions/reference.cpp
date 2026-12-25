#include <bits/stdc++.h>
using namespace std;

// Meera walks from position 0, Kabir from position L. Return the smallest total walk.
long long fewestSteps(int n, int L, const vector<int>& p) {
    vector<int> marks(p);
    marks.push_back(0);
    marks.push_back(L);
    sort(marks.begin(), marks.end());
    int widest = 0;
    for (int i = 1; i < n + 2; i++) {
        int gap = marks[i] - marks[i - 1];
        widest = max(widest, gap);  // viz: gap
    }
    return 2LL * (L - widest);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    cout << fewestSteps(n, L, p) << '\n';
    return 0;
}
